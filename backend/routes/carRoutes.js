import express from 'express';
import { getCars, getCarById, createCar, updateCar, deleteCar, toggleFavorite } from '../controllers/carController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import multerUpload from '../config/cloudinary.js';

const router = express.Router();

// Public routes
router.get('/', getCars);
router.get('/:id', getCarById);

// Protected routes (User favorites)
router.post('/:id/favorite', protect, toggleFavorite);

// Administrative routes
router.post('/', protect, admin, multerUpload.single('image'), createCar);
router.put('/:id', protect, admin, multerUpload.single('image'), updateCar);
router.delete('/:id', protect, admin, deleteCar);

export default router;
