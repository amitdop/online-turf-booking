import express from 'express';
const router = express.Router();
import {
    getTurfs,
    getNearbyTurfs,
    getTurfById,
    createTurf,
    getAllTurfsAdmin,
    approveTurf,
    getOwnerTurfs,
    deleteTurf,
    createTurfReview,
} from '../controllers/turfController.js';
import { protect, owner, admin } from '../middleware/authMiddleware.js';

router.route('/').get(getTurfs).post(protect, owner, createTurf);
router.route('/nearby').get(getNearbyTurfs);
router.route('/owner/my-turfs').get(protect, owner, getOwnerTurfs);
router.route('/admin/all').get(protect, admin, getAllTurfsAdmin);
router.route('/:id/approve').put(protect, admin, approveTurf);
router.route('/:id/reviews').post(protect, createTurfReview);
router.route('/:id').get(getTurfById).delete(protect, admin, deleteTurf);

export default router;
