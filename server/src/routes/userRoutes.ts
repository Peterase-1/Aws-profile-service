import express from 'express';
import { uploadProfile, getProfile } from '../controllers/userController';
import authenticate from '../middleware/authMiddleware';
import upload from '../middleware/uploadMiddleware';

const router = express.Router();

router.post('/upload-profile', authenticate, upload.single('profileImage'), uploadProfile);
router.get('/profile', authenticate, getProfile);

export default router;
