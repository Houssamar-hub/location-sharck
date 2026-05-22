import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Car name is required'],
    trim: true,
  },
  brand: {
    type: String,
    required: [true, 'Brand is required'],
    trim: true,
  },
  category: {
    type: String,
    enum: ['SUV', 'Sport', 'Luxury', 'Electric'],
    required: [true, 'Category is required'],
  },
  pricePerDay: {
    type: Number,
    required: [true, 'Price per day is required'],
  },
  images: [{
    type: String,
    required: [true, 'At least one image is required'],
  }],
  fuel: {
    type: String,
    enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid'],
    required: [true, 'Fuel type is required'],
  },
  transmission: {
    type: String,
    enum: ['Automatic', 'Manual'],
    required: [true, 'Transmission type is required'],
  },
  seats: {
    type: Number,
    required: [true, 'Seat count is required'],
  },
  horsepower: {
    type: Number,
    required: [true, 'Horsepower is required'],
  },
  acceleration: {
    type: String,
    required: [true, 'Acceleration (e.g. 2.8s) is required'],
  },
  topSpeed: {
    type: Number,
    required: [true, 'Top speed is required'],
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  available: {
    type: Boolean,
    default: true,
  },
  rating: {
    type: Number,
    default: 5,
    min: 1,
    max: 5,
  },
}, {
  timestamps: true,
});

const Car = mongoose.model('Car', carSchema);
export default Car;
