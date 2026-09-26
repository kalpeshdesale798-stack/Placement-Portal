import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import User from './models/User.js';

dotenv.config();

const seedUser = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Remove any existing user with the same email to allow re-running the test cleanly
    await User.deleteOne({ email: 'teststudent@kkwagh.edu.in' });

    // Hash password with 10 salt rounds
    const hashedPassword = await bcrypt.hash('test123', 10);

    const newUser = new User({
      name: 'Test Student',
      email: 'teststudent@kkwagh.edu.in',
      password: hashedPassword,
      role: 'student',
      prn: 'TEST001',
      branch: 'Computer Engineering',
      year: 3,
    });

    const savedUser = await newUser.save();
    console.log('User created successfully:');
    console.log(`Name: ${savedUser.name}`);
    console.log(`Email: ${savedUser.email}`);
  } catch (error) {
    console.error('Error seeding user:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
  }
};

seedUser();
