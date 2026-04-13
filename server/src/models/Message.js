import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  interviewId: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview', required: true },
  role: { type: String, enum: ['system', 'interviewer', 'user', 'director'], required: true },
  content: { type: String, required: true },
  evaluation: {
    score: { type: Number },
    technical_accuracy: { type: Number },
    depth: { type: Number },
    communication: { type: Number },
    feedback: { type: String },
    weaknesses: [{ type: String }]
  },
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model('Message', messageSchema);
