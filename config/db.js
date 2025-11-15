import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const uri = process.env.MongoDB_URL;
    if (!uri || typeof uri !== 'string') {
      throw new Error('Environment variable MONGO_URI is missing or empty. Create a .env file with MONGO_URI=your_connection_string');
    }
    const conn = await mongoose.connect(uri, {
      // future connection options can go here
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    // Only exit in non-test environments
    if (process.env.NODE_ENV !== 'test') process.exit(1);
  }
};

export default connectDB;
