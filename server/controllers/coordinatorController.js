import User from '../models/User.js';

export const getCoordinatorProfile = async (req, res) => {
  try {
    // Ensure only coordinators can access this endpoint
    if (req.user?.role !== 'coordinator') {
      return res.status(403).json({
        success: false,
        message: 'Access denied',
      });
    }

    // Find coordinator by ID from the JWT payload without password or student-specific fields
    const coordinator = await User.findById(req.user.userId).select('name email role');

    if (!coordinator) {
      return res.status(404).json({
        success: false,
        message: 'Coordinator not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        name: coordinator.name,
        email: coordinator.email,
        role: coordinator.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error retrieving profile',
      error: error.message,
    });
  }
};
