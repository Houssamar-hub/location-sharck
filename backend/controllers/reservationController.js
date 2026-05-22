import Reservation from '../models/Reservation.js';
import Car from '../models/Car.js';

// @desc    Get logged-in user's reservations
// @route   GET /api/reservations/my
// @access  Private
export const getMyReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({ user: req.user._id })
      .populate('car')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: reservations.length, reservations });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new reservation
// @route   POST /api/reservations
// @access  Private
export const createReservation = async (req, res, next) => {
  try {
    const { carId, pickupLocation, returnLocation, startDate, endDate } = req.body;

    if (!carId || !pickupLocation || !returnLocation || !startDate || !endDate) {
      return res.status(400).json({ success: false, message: 'Please provide all reservation details' });
    }

    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    if (!car.available) {
      return res.status(400).json({ success: false, message: 'This vehicle is currently unavailable for rental' });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    // Validate dates
    if (start < new Date().setHours(0,0,0,0)) {
      return res.status(400).json({ success: false, message: 'Pickup date cannot be in the past' });
    }
    if (end <= start) {
      return res.status(400).json({ success: false, message: 'Return date must be after pickup date' });
    }

    // Calculate total days (minimum 1 day)
    const diffTime = Math.abs(end - start);
    const totalDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    // Check for reservation date overlaps
    const overlappingReservation = await Reservation.findOne({
      car: carId,
      status: { $ne: 'Cancelled' },
      $or: [
        {
          startDate: { $lte: end },
          endDate: { $gte: start }
        }
      ]
    });

    if (overlappingReservation) {
      return res.status(400).json({ 
        success: false, 
        message: 'This car is already booked during your selected dates. Please choose another time slot or vehicle.' 
      });
    }

    const totalPrice = totalDays * car.pricePerDay;

    const reservation = await Reservation.create({
      user: req.user._id,
      car: carId,
      pickupLocation,
      returnLocation,
      startDate: start,
      endDate: end,
      totalDays,
      totalPrice,
      status: 'Confirmed' // Direct instant confirmation for a highly satisfying customer experience
    });

    res.status(201).json({ success: true, reservation });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all reservations
// @route   GET /api/reservations/all
// @access  Private/Admin
export const getAllReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({})
      .populate('user', 'name email')
      .populate('car', 'name brand pricePerDay category')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: reservations.length, reservations });
  } catch (error) {
    next(error);
  }
};

// @desc    Update reservation status
// @route   PUT /api/reservations/:id/status
// @access  Private/Admin
export const updateReservationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    
    if (!status || !['Pending', 'Confirmed', 'Completed', 'Cancelled'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid reservation status' });
    }

    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    reservation.status = status;
    await reservation.save();

    res.json({ success: true, reservation });
  } catch (error) {
    next(error);
  }
};
