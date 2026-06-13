import express from 'express';
import { check, validationResult } from 'express-validator';
import {
    authUser,
    registerUser,
    getUserProfile,
    getUsers,
} from '../controllers/userController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Middleware to handle validation results
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array()[0].msg });
    }
    next();
};

router.route('/')
    .post(
        [
            check('name', 'Name is required').not().isEmpty(),
            check('email', 'Please include a valid email').isEmail(),
            check('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
        ],
        validate,
        registerUser
    )
    .get(protect, admin, getUsers);

router.post(
    '/login',
    [
        check('email', 'Please include a valid email').isEmail(),
        check('password', 'Password is required').exists(),
    ],
    validate,
    authUser
);

router.route('/profile').get(protect, getUserProfile);

export default router;
