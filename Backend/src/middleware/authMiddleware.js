const User = require('../models/User');

// Simple ID-based protection
exports.protect = async (req, res, next) => {
  // Look for userId in headers
  const userId = req.headers['x-user-id'];

  if (!userId) {
    return res.status(401).json({ message: 'Not authorized, no user ID provided' });
  }

  try {
    // Get user from the DB
    req.user = await User.findByPk(userId);

    if (!req.user) {
      return res.status(401).json({ message: 'User not found' });
    }

    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: 'Not authorized' });
  }
};

// Grant access to specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `User role ${req.user ? req.user.role : 'none'} is not authorized to access this route`
      });
    }
    next();
  };
};
