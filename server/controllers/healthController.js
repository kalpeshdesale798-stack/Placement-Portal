import mongoose from 'mongoose';

// @desc    Get system health status
// @route   GET /api/health
// @access  Public
export const getHealthStatus = (req, res) => {
  const dbState = mongoose.connection.readyState;
  const states = {
    0: 'Disconnected',
    1: 'Connected',
    2: 'Connecting',
    3: 'Disconnecting',
  };

  res.status(200).json({
    status: 'OK',
    message: 'College Placement Management Portal API is running smoothly',
    timestamp: new Date().toISOString(),
    database: states[dbState] || 'Unknown',
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0',
  });
};
