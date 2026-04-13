import express from 'express';
import { startInterview, sendMessage, getInterviewHistory } from '../controllers/interviewController.js';

const router = express.Router();

router.post('/', startInterview);
router.post('/:id/messages', sendMessage);
router.get('/:id', getInterviewHistory);

export default router;
