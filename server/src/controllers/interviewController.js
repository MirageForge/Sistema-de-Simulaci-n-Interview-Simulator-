import { InterviewEngine } from '../engine/InterviewEngine.js';
import Interview from '../models/Interview.js';
import Message from '../models/Message.js';

export const startInterview = async (req, res) => {
  try {
    const { category, targetLevel, interviewStyle, userId } = req.body;
    const result = await InterviewEngine.startInterview({ userId, category, targetLevel, interviewStyle });
    res.status(201).json(result);
  } catch (error) {
    console.error('Error starting interview:', error);
    res.status(500).json({ error: error.message });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    
    if (!content) return res.status(400).json({ error: 'Message content is required' });

    const result = await InterviewEngine.processTurn(id, content);
    res.status(200).json(result);
  } catch (error) {
    console.error('Error processing message:', error);
    res.status(500).json({ error: error.message });
  }
};

export const getInterviewHistory = async (req, res) => {
  try {
    const { id } = req.params;
    const interview = await Interview.findById(id);
    if (!interview) return res.status(404).json({ error: 'Interview not found' });
    
    const messages = await Message.find({ interviewId: id }).sort({ timestamp: 1 });
    res.status(200).json({ interview, messages });
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ error: error.message });
  }
};
