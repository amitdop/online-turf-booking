import express from 'express';
const router = express.Router();
import {
    addBookingItems,
    getBookingById,
    createRazorpayOrder,
    getBookings,
    getOwnerBookings,
    getMyBookings,
    updateBookingStatus,
} from '../controllers/bookingController.js';
import { protect, admin, owner } from '../middleware/authMiddleware.js';

router.route('/').post(protect, addBookingItems).get(protect, admin, getBookings);
router.route('/mybookings').get(protect, getMyBookings);
router.route('/owner').get(protect, owner, getOwnerBookings);
router.route('/:id').get(protect, getBookingById);
router.route('/:id/pay').post(protect, createRazorpayOrder);
router.route('/:id/status').put(protect, updateBookingStatus);

export default router;
