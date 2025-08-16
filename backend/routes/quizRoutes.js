import express from 'express';
import {
  createQuiz,
  getQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz
} from '../controllers/quizController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public to logged-in users
router.get('/', authMiddleware, getQuizzes);
router.get('/:id', authMiddleware, getQuizById);

// Admin only
router.post('/', authMiddleware, authorizeRoles('admin'), createQuiz);
router.put('/:id', authMiddleware, authorizeRoles('admin'), updateQuiz);
router.delete('/:id', authMiddleware, authorizeRoles('admin'), deleteQuiz);

export default router;
