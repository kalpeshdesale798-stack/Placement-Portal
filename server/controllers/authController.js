import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const loginUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Validate that email and password are provided
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password',
      });
    }

    // Validate requested role if provided
    if (!role || (role !== 'student' && role !== 'coordinator')) {
      return res.status(400).json({
        success: false,
        message: 'Please select a valid login role (Student or T&P Coordinator)',
      });
    }

    // Normalize email (trim spaces and lowercase)
    const normalizedEmail = email.trim().toLowerCase();

    // Validate domain requirement
    if (!normalizedEmail.endsWith('@kkwagh.edu.in')) {
      return res.status(400).json({
        success: false,
        message: 'Please use your official college email (@kkwagh.edu.in)',
      });
    }

    // Find the user by email in the database
    const user = await User.findOne({ email: normalizedEmail });

    // Check if user exists
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Compare provided password with hashed password in database
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Verify requested role matches the actual database role
    if (user.role !== role) {
      return res.status(403).json({
        success: false,
        message: 'Selected role does not match your account role',
      });
    }

    // Generate JWT token with authoritative database role
    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Successful login response
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token: token,
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: error.message,
    });
  }
};

