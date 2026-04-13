import OpenAI from 'openai';
import dotenv from 'dotenv';
import { getEvaluatorPrompt, getDirectorPrompt, getInterviewerPrompt } from './prompts.js';
import Interview from '../models/Interview.js';
import Message from '../models/Message.js';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export class InterviewEngine {
  static async startInterview({ userId, category, targetLevel, interviewStyle }) {
    const interview = new Interview({ userId, category, targetLevel, interviewStyle });
    await interview.save();

    const systemPrompt = getInterviewerPrompt(interviewStyle, targetLevel, category);
    
    // First message starts the interview
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Use mini for speed/cost, assuming user wants MVP, can be changed
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: "Hello, I am ready to start the interview." }
      ],
      temperature: 0.7,
    });

    const aiResponse = completion.choices[0].message.content;

    const botMessage = new Message({
      interviewId: interview._id,
      role: 'interviewer',
      content: aiResponse
    });
    await botMessage.save();

    return { interview, firstMessage: botMessage };
  }

  static async processTurn(interviewId, userResponseContent) {
    const interview = await Interview.findById(interviewId);
    if (!interview) throw new Error('Interview not found');

    // Save user response
    const userMessage = new Message({
      interviewId,
      role: 'user',
      content: userResponseContent
    });
    await userMessage.save();

    // Fetch previous context
    const history = await Message.find({ interviewId }).sort({ timestamp: 1 });
    
    // Evaluate if there's a previous question
    const previousQuestion = history.length >= 2 ? history[history.length - 2].content : "";
    let evaluation = null;

    if (previousQuestion) {
      const evalPrompt = getEvaluatorPrompt(interview.targetLevel, interview.category);
      const evalCompletion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: evalPrompt },
          { role: "user", content: `Question asked: ${previousQuestion}\nUser's answer: ${userResponseContent}` }
        ],
        response_format: { type: "json_object" }
      });

      evaluation = JSON.parse(evalCompletion.choices[0].message.content);
      
      // Update User message with evaluation
      userMessage.evaluation = evaluation;
      await userMessage.save();

      // Track weaknesses
      if (evaluation.weaknesses && evaluation.weaknesses.length > 0) {
        interview.contextMemory.push(...evaluation.weaknesses);
        await interview.save();
      }
    }

    // Direct the interview (Decide next step)
    const directorPrompt = getDirectorPrompt();
    const directorCompletion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: directorPrompt },
        { role: "user", content: `Previous evaluation: ${JSON.stringify(evaluation || {})}\nContext/Weaknesses: ${JSON.stringify(interview.contextMemory)}` }
      ],
      response_format: { type: "json_object" }
    });

    const directorDecision = JSON.parse(directorCompletion.choices[0].message.content);

    // Generate Interviewer's next question/response based on Director's instruction
    const interviewerHistory = history.map(m => ({
      role: m.role === 'interviewer' ? 'assistant' : 'user',
      content: m.content
    }));

    const nextInterviewerPrompt = `Director instruction for your next response: ${directorDecision.instructionForInterviewer}. Remember your persona.`;
    
    const finalCompletion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: getInterviewerPrompt(interview.interviewStyle, interview.targetLevel, interview.category) },
        ...interviewerHistory,
        { role: "system", content: nextInterviewerPrompt }
      ]
    });

    const finalAnswer = finalCompletion.choices[0].message.content;

    const botMessage = new Message({
      interviewId,
      role: 'interviewer',
      content: finalAnswer
    });
    await botMessage.save();

    return { 
      evaluation, // return evaluation of their previous round
      nextMessage: botMessage,
      directorDecision 
    };
  }
}
