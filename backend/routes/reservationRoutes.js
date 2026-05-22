import express from 'express';
import { getMyReservations, createReservation, getAllReservations, updateReservationStatus } from '../controllers/reservationController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// User reservation routes
router.get('/my', protect, getMyReservations);
router.post('/', protect, createReservation);

// Administrator reservation routes
router.get('/all', protect, admin, getAllReservations);
router.put('/:id/status', protect, admin, updateReservationStatus);

export default router;
