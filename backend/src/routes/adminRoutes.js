import express from 'express';
const router = express.Router();
import { getAdminStats, cleanupBookings } from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router.route('/stats').get(protect, admin, getAdminStats);
router.route('/cleanup-bookings').delete(protect, admin, cleanupBookings);

export default router;
