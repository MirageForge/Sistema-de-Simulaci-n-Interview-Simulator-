import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import interviewRoutes from './src/routes/interviews.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/interviews', interviewRoutes);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'API running smoothly' });
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/interview_simulator';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Failed to connect to MongoDB', err);
  });
