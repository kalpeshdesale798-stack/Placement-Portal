import express from 'express';
import { getStudentProfile, updateStudentProfile } from '../controllers/studentController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/students/profile
router.get('/profile', authMiddleware, getStudentProfile);

// PUT /api/students/profile
router.put('/profile', authMiddleware, updateStudentProfile);

export default router;
