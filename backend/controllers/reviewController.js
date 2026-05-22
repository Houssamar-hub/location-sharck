import Review from '../models/Review.js';
import Car from '../models/Car.js';

// @desc    Create a review for a car
// @route   POST /api/reviews/:carId
// @access  Private
export const createReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const carId = req.params.carId;

    if (!rating || !comment) {
      return res.status(400).json({ success: false, message: 'Please provide rating and comment' });
    }

    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    // Check if user has already reviewed this car to prevent spamming
    const alreadyReviewed = await Review.findOne({ user: req.user._id, car: carId });
    if (alreadyReviewed) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this vehicle' });
    }

    const review = await Review.create({
      user: req.user._id,
      userName: req.user.name,
      car: carId,
      rating: Number(rating),
      comment
    });

    res.status(201).json({ success: true, review });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all reviews for a car
// @route   GET /api/reviews/:carId
// @access  Public
export const getReviewsForCar = async (req, res, next) => {
  try {
    const reviews = await Review.find({ car: req.params.carId })
      .sort({ createdAt: -1 });

    res.json({ success: true, count: reviews.length, reviews });
  } catch (error) {
    next(error);
  }
};
