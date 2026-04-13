import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: String, enum: ['junior', 'mid', 'senior'], default: 'mid' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);
