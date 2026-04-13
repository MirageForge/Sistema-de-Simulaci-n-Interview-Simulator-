import mongoose from 'mongoose';

const interviewSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false }, // Opcional en MVP sin auth
  category: { type: String, required: true }, // ej: 'frontend', 'backend', 'system-design'
  targetLevel: { type: String, enum: ['junior', 'mid', 'senior'], default: 'mid' },
  interviewStyle: { type: String, enum: ['tech-giant', 'startup', 'relaxed', 'strict'], default: 'startup' },
  status: { type: String, enum: ['ongoing', 'completed'], default: 'ongoing' },
  overallScore: { type: Number, default: 0 },
  skillsEvaluation: {
    technical_accuracy: { type: Number, default: 0 },
    depth: { type: Number, default: 0 },
    communication: { type: Number, default: 0 }
  },
  contextMemory: [{ type: String }], // Errores y debilidades rastreadas durante el proceso
  startedAt: { type: Date, default: Date.now },
  endedAt: { type: Date }
});

export default mongoose.model('Interview', interviewSchema);
