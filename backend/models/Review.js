import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  userName: {
    type: String,
    required: true,
  },
  car: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Car',
    required: true,
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
    required: [true, 'Comment is required'],
    trim: true,
  },
}, {
  timestamps: true,
});

// Update car rating after a review is saved
reviewSchema.post('save', async function () {
  const Review = this.constructor;
  const Car = mongoose.model('Car');
  
  const stats = await Review.aggregate([
    { $match: { car: this.car } },
    { $group: { _id: '$car', avgRating: { $avg: '$rating' } } },
  ]);

  if (stats.length > 0) {
    await Car.findByIdAndUpdate(this.car, {
      rating: parseFloat(stats[0].avgRating.toFixed(1)),
    });
  }
});

const Review = mongoose.model('Review', reviewSchema);
export default Review;
