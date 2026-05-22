import express from 'express';
import { createReview, getReviewsForCar } from '../controllers/reviewController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/:carId', getReviewsForCar);
router.post('/:carId', protect, createReview);

export default router;
