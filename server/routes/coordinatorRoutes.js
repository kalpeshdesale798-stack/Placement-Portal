import express from 'express';
import { getCoordinatorProfile } from '../controllers/coordinatorController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/coordinators/profile
router.get('/profile', authMiddleware, getCoordinatorProfile);

export default router;
