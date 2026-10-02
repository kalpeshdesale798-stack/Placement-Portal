import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import User from './models/User.js';

dotenv.config();

const seedCoordinator = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Remove any existing user with the same email to allow clean re-seeding
    await User.deleteOne({ email: 'testcoordinator@kkwagh.edu.in' });

    // Hash password with 10 salt rounds
    const hashedPassword = await bcrypt.hash('coord123', 10);

    const newCoordinator = new User({
      name: 'Test Coordinator',
      email: 'testcoordinator@kkwagh.edu.in',
      password: hashedPassword,
      role: 'coordinator',
    });

    const savedUser = await newCoordinator.save();
    console.log('Coordinator user created successfully:');
    console.log(`Name: ${savedUser.name}`);
    console.log(`Email: ${savedUser.email}`);
    console.log(`Role: ${savedUser.role}`);
  } catch (error) {
    console.error('Error seeding coordinator:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
  }
};

seedCoordinator();
