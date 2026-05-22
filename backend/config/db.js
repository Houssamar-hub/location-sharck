import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/location-sharck');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database connection error: ${error.message}`);
    // If database connection fails, log error but don't crash in dev so mock mode/in-memory handles can be printed.
    process.exit(1);
  }
};

export default connectDB;
