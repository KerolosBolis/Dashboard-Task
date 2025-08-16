import express from 'express';
import {
  createAnnouncement,
  getAnnouncements,
  getAnnouncementById,
  updateAnnouncement,
  deleteAnnouncement
} from '../controllers/announcementController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

// View (all users)
router.get('/', authMiddleware, getAnnouncements);
router.get('/:id', authMiddleware, getAnnouncementById);

// Admin only
router.post('/', authMiddleware, authorizeRoles('admin'), createAnnouncement);
router.put('/:id', authMiddleware, authorizeRoles('admin'), updateAnnouncement);
router.delete('/:id', authMiddleware, authorizeRoles('admin'), deleteAnnouncement);

export default router;
