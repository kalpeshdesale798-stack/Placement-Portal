import User from '../models/User.js';

export const getStudentProfile = async (req, res) => {
  try {
    // Ensure only students can access this endpoint
    if (req.user?.role !== 'student') {
      return res.status(403).json({
        success: false,
        message: 'Access denied',
      });
    }

    // Find student by ID from the JWT payload without password
    const student = await User.findById(req.user.userId).select('name email role prn branch year');

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        name: student.name,
        email: student.email,
        role: student.role,
        prn: student.prn,
        branch: student.branch,
        year: student.year,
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

export const updateStudentProfile = async (req, res) => {
  try {
    // Ensure only students can access this endpoint
    if (req.user?.role !== 'student') {
      return res.status(403).json({
        success: false,
        message: 'Access denied',
      });
    }

    const { name, prn, branch, year } = req.body;

    // Validate name if provided
    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({
          success: false,
          message: 'Name must be a non-empty string',
        });
      }
    }

    // Validate prn if provided
    if (prn !== undefined) {
      if (typeof prn !== 'string') {
        return res.status(400).json({
          success: false,
          message: 'PRN must be a string',
        });
      }
    }

    // Validate branch if provided
    if (branch !== undefined) {
      if (typeof branch !== 'string') {
        return res.status(400).json({
          success: false,
          message: 'Branch must be a string',
        });
      }
    }

    // Validate year if provided (must be integer between 1 and 4)
    if (year !== undefined) {
      const yearNum = Number(year);
      if (!Number.isInteger(yearNum) || yearNum < 1 || yearNum > 4) {
        return res.status(400).json({
          success: false,
          message: 'Year must be an integer between 1 and 4',
        });
      }
    }

    const student = await User.findById(req.user.userId);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    // Apply allowed updates only (email, role, password, _id remain strictly protected)
    if (name !== undefined) student.name = name.trim();
    if (prn !== undefined) student.prn = prn.trim();
    if (branch !== undefined) student.branch = branch.trim();
    if (year !== undefined) student.year = Number(year);

    await student.save();

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        name: student.name,
        email: student.email,
        role: student.role,
        prn: student.prn,
        branch: student.branch,
        year: student.year,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error updating profile',
      error: error.message,
    });
  }
};
