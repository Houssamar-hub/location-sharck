import Car from '../models/Car.js';
import User from '../models/User.js';
import { uploadImage } from '../config/cloudinary.js';

// @desc    Get all cars with advanced filtering
// @route   GET /api/cars
// @access  Public
export const getCars = async (req, res, next) => {
  try {
    const { category, brand, fuel, transmission, minPrice, maxPrice, search } = req.query;
    let query = {};

    // Apply filters
    if (category) {
      query.category = category;
    }
    if (brand) {
      query.brand = { $regex: new RegExp(brand, 'i') };
    }
    if (fuel) {
      query.fuel = fuel;
    }
    if (transmission) {
      query.transmission = transmission;
    }
    if (minPrice || maxPrice) {
      query.pricePerDay = {};
      if (minPrice) query.pricePerDay.$gte = Number(minPrice);
      if (maxPrice) query.pricePerDay.$lte = Number(maxPrice);
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const cars = await Car.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: cars.length, cars });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single car by ID
// @route   GET /api/cars/:id
// @access  Public
export const getCarById = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }
    res.json({ success: true, car });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new car
// @route   POST /api/cars
// @access  Private/Admin
export const createCar = async (req, res, next) => {
  try {
    const carData = { ...req.body };

    // Convert fields to correct types
    if (carData.pricePerDay) carData.pricePerDay = Number(carData.pricePerDay);
    if (carData.seats) carData.seats = Number(carData.seats);
    if (carData.horsepower) carData.horsepower = Number(carData.horsepower);
    if (carData.topSpeed) carData.topSpeed = Number(carData.topSpeed);

    // Handle single or multiple images
    let imageUrls = [];
    if (req.file) {
      const url = await uploadImage(req.file);
      if (url) imageUrls.push(url);
    } else if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const url = await uploadImage(file);
        if (url) imageUrls.push(url);
      }
    }

    // Use default premium mockup images if none are uploaded
    if (imageUrls.length > 0) {
      carData.images = imageUrls;
    } else if (typeof carData.images === 'string') {
      carData.images = [carData.images];
    } else if (!carData.images || carData.images.length === 0) {
      // Default placeholder if none
      carData.images = ['https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1000'];
    }

    const car = await Car.create(carData);
    res.status(201).json({ success: true, car });
  } catch (error) {
    next(error);
  }
};

// @desc    Update car details
// @route   PUT /api/cars/:id
// @access  Private/Admin
export const updateCar = async (req, res, next) => {
  try {
    let car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    const updates = { ...req.body };

    // Handle image upload if a new file is attached
    if (req.file) {
      const url = await uploadImage(req.file);
      if (url) {
        updates.images = [url];
      }
    }

    car = await Car.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, car });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete car
// @route   DELETE /api/cars/:id
// @access  Private/Admin
export const deleteCar = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    await Car.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Car removed successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle favorite status for a car
// @route   POST /api/cars/:id/favorite
// @access  Private
export const toggleFavorite = async (req, res, next) => {
  try {
    const carId = req.params.id;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    const isFav = user.favorites.includes(carId);
    if (isFav) {
      user.favorites = user.favorites.filter(id => id.toString() !== carId);
    } else {
      user.favorites.push(carId);
    }

    await user.save();
    res.json({
      success: true,
      isFavorite: !isFav,
      favorites: user.favorites,
    });
  } catch (error) {
    next(error);
  }
};
