import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Car from '../models/Car.js';
import Review from '../models/Review.js';
import Reservation from '../models/Reservation.js';

dotenv.config();

const carsData = [
  {
    name: 'Sharck Aventador S',
    brand: 'Lamborghini',
    category: 'Sport',
    pricePerDay: 1200,
    images: ['https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&q=80&w=1200'],
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 2,
    horsepower: 740,
    acceleration: '2.9s',
    topSpeed: 350,
    description: 'Experience the adrenaline-fueled thrill of the Sharck Lamborghini Aventador S. With its roaring V12 engine, active aerodynamics, and carbon-fiber monocoque chassis, this mechanical beast cuts through wind like a deep-sea predator. Complete with an custom electric-blue wrap.',
    available: true,
    rating: 4.9,
  },
  {
    name: 'Model S Plaid',
    brand: 'Tesla',
    category: 'Electric',
    pricePerDay: 650,
    images: ['https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200'],
    fuel: 'Electric',
    transmission: 'Automatic',
    seats: 5,
    horsepower: 1020,
    acceleration: '1.99s',
    topSpeed: 322,
    description: 'Redefine modern acceleration with the absolute pinnacle of electric motoring. The Tesla Model S Plaid delivers peak supercar acceleration with tri-motor AWD, an executive carbon fiber interior layout, and ultra-high-tech autopilot. Perfect for eco-conscious luxury enthusiasts.',
    available: true,
    rating: 4.8,
  },
  {
    name: '911 GT3 RS',
    brand: 'Porsche',
    category: 'Sport',
    pricePerDay: 950,
    images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200'],
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 2,
    horsepower: 518,
    acceleration: '3.2s',
    topSpeed: 296,
    description: 'Designed for track performance but bred for the street, the Porsche 911 GT3 RS features race-bred aerodynamics, a high-revving 4.0-liter naturally aspirated engine, and carbon fiber reinforcements. A purist machine with surgical handling.',
    available: true,
    rating: 5.0,
  },
  {
    name: 'Range Rover Autobiography',
    brand: 'Land Rover',
    category: 'SUV',
    pricePerDay: 550,
    images: ['https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=1200'],
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 5,
    horsepower: 523,
    acceleration: '4.4s',
    topSpeed: 250,
    description: 'The absolute gold standard in ultra-luxury SUVs. The Range Rover Autobiography offers rear hot-stone massage executive seats, active road noise cancellation, a premium refrigerator console, and a commanding driving position for ultimate travel royalty.',
    available: true,
    rating: 4.7,
  },
  {
    name: 'Phantom Ghost V12',
    brand: 'Rolls-Royce',
    category: 'Luxury',
    pricePerDay: 1800,
    images: ['https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&q=80&w=1200'],
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 5,
    horsepower: 563,
    acceleration: '4.6s',
    topSpeed: 250,
    description: 'The whisper-quiet V12 twin-turbo engine and self-leveling planar suspension make the Rolls-Royce Ghost a moving sanctuary. Outfitted with premium leather, real open-pore wood finishes, and the iconic fiber-optic Starlight Headliner.',
    available: true,
    rating: 5.0,
  },
  {
    name: 'RS e-tron GT',
    brand: 'Audi',
    category: 'Electric',
    pricePerDay: 750,
    images: ['https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1200'],
    fuel: 'Electric',
    transmission: 'Automatic',
    seats: 5,
    horsepower: 637,
    acceleration: '3.1s',
    topSpeed: 250,
    description: 'Where electric futuristic design meets athletic high-performance. The Audi RS e-tron GT features advanced matrix laser headlights, acoustic glass, and a modern carbon-trimmed cockpit with fully digital haptic displays.',
    available: true,
    rating: 4.9,
  }
];

const seedDB = async () => {
  try {
    console.log('Connecting to database for seeding...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/location-sharck');
    console.log('Connected successfully!');

    // Clear old data
    console.log('Clearing old collections...');
    await User.deleteMany({});
    await Car.deleteMany({});
    await Review.deleteMany({});
    await Reservation.deleteMany({});
    console.log('Collections cleared.');

    // Seed Users (Admin & User)
    console.log('Seeding administrative and standard user profiles...');
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const testAdmin = await User.create({
      name: 'Sharck Admin',
      email: 'admin@sharck.com',
      password: 'password123', // User model's pre-save hook handles hashing automatically
      role: 'admin',
    });

    const testUser = await User.create({
      name: 'John Doe',
      email: 'user@sharck.com',
      password: 'password123',
      role: 'user',
    });

    console.log(`Created admin account: ${testAdmin.email} (password: password123)`);
    console.log(`Created test user account: ${testUser.email} (password: password123)`);

    // Seed Cars
    console.log('Seeding premium vehicles...');
    const insertedCars = await Car.insertMany(carsData);
    console.log(`Seeded ${insertedCars.length} luxury vehicles.`);

    // Seed Reviews
    console.log('Seeding starting reviews...');
    
    const reviewData = [
      {
        user: testUser._id,
        userName: testUser.name,
        car: insertedCars[0]._id, // Lamborghini
        rating: 5,
        comment: 'Renting this Lamborghini Aventador was an absolute dream! The roar of the V12 is unforgettable, and the neon cyan aesthetics of Location Sharck matched the car perfectly. Seamless rental process.',
      },
      {
        user: testUser._id,
        userName: testUser.name,
        car: insertedCars[1]._id, // Tesla Plaid
        rating: 4,
        comment: 'Unbelievable acceleration. The Model S Plaid feels like a spaceship. Deducted 1 star only because the pickup process had a small queue, but otherwise the car itself was immaculate!',
      },
      {
        user: testUser._id,
        userName: testUser.name,
        car: insertedCars[4]._id, // Rolls Royce
        rating: 5,
        comment: 'Absolute perfection. Felt like a literal billionaire riding in the back with the starlight roof. Worth every single penny. I will definitely be renting again for my next business gala.',
      }
    ];

    await Review.create(reviewData);
    console.log('Reviews seeded successfully.');

    console.log('Database seeding completed successfully! Location Sharck is ready for action.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding operation failed:', error.message);
    process.exit(1);
  }
};

seedDB();
