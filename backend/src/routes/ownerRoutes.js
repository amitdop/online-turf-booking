import express from 'express';
import { getOwnerStats } from '../controllers/ownerController.js';
import { protect, owner } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/stats').get(protect, owner, getOwnerStats);

export default router;
