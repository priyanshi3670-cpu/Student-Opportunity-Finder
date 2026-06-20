const User = require('../models/User');
const bcrypt = require('bcryptjs');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, bio, skills } = req.body;

    // Check if user exists
    let user = await User.findOne({ where: { email } });
    if (user) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Serialize skills array to JSON string for DB
    const serializedSkills = Array.isArray(skills) ? JSON.stringify(skills) : (skills || '');

    // Create user
    user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'student',
      bio: bio || '',
      skills: serializedSkills
    });

    let parsedSkills = [];
    if (user.skills) {
      try {
        parsedSkills = JSON.parse(user.skills);
      } catch (e) {
        parsedSkills = user.skills.split(',').map(s => s.trim()).filter(Boolean);
      }
    }

    res.status(201).json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      bio: user.bio,
      skills: parsedSkills
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check for user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    let parsedSkills = [];
    if (user.skills) {
      try {
        parsedSkills = JSON.parse(user.skills);
      } catch (e) {
        parsedSkills = user.skills.split(',').map(s => s.trim()).filter(Boolean);
      }
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      bio: user.bio,
      skills: parsedSkills
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Social Login / Register (Google/GitHub)
// @route   POST /api/auth/social-login
// @access  Public
exports.socialLogin = async (req, res) => {
  try {
    const { name, email, provider } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email is required for social login' });
    }

    // Check if user already exists
    let user = await User.findOne({ where: { email } });

    if (!user) {
      // Create a new user with default password (randomly generated)
      const randomPassword = Math.random().toString(36).slice(-8) + 'A1!';
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(randomPassword, salt);

      user = await User.create({
        name: name || email.split('@')[0],
        email,
        password: hashedPassword,
        role: 'student', // Default to student
        bio: `Signed up via ${provider || 'Social Login'}`,
        skills: JSON.stringify([])
      });
    }

    let parsedSkills = [];
    if (user.skills) {
      try {
        parsedSkills = JSON.parse(user.skills);
      } catch (e) {
        parsedSkills = user.skills.split(',').map(s => s.trim()).filter(Boolean);
      }
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      bio: user.bio,
      skills: parsedSkills
    });
  } catch (error) {
    console.error("Social login error:", error);
    res.status(500).json({ message: 'Server error during social login' });
  }
};
