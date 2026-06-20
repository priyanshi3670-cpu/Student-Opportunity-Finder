const User = require('../models/User');

// @desc    Get current user profile
// @route   GET /api/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Convert skills and interests from strings back to JSON arrays if necessary
    let skills = [];
    let interests = [];
    try {
      skills = user.skills ? JSON.parse(user.skills) : [];
    } catch (e) {
      skills = user.skills ? user.skills.split(',').map(s => s.trim()) : [];
    }

    try {
      interests = user.interests ? JSON.parse(user.interests) : [];
    } catch (e) {
      interests = user.interests ? user.interests.split(',').map(i => i.trim()) : [];
    }

    // Calculate completeness profile score
    let filledFields = 0;
    const fieldsToCheck = ['name', 'email', 'phone', 'education', 'college', 'location', 'bio'];
    fieldsToCheck.forEach(field => {
      if (user[field]) filledFields++;
    });
    if (skills.length > 0) filledFields++;
    if (interests.length > 0) filledFields++;
    const completeness = Math.round((filledFields / (fieldsToCheck.length + 2)) * 100);

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      education: user.education || '',
      college: user.college || '',
      location: user.location || '',
      bio: user.bio || '',
      role: user.role,
      skills,
      interests,
      completeness
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update current user profile
// @route   PUT /api/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { name, phone, education, college, location, bio, skills, interests } = req.body;

    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (education !== undefined) user.education = education;
    if (college !== undefined) user.college = college;
    if (location !== undefined) user.location = location;
    if (bio !== undefined) user.bio = bio;
    
    if (skills !== undefined) {
      user.skills = Array.isArray(skills) ? JSON.stringify(skills) : skills;
    }
    if (interests !== undefined) {
      user.interests = Array.isArray(interests) ? JSON.stringify(interests) : interests;
    }

    await user.save();

    // Return updated profile details
    let parsedSkills = [];
    let parsedInterests = [];
    try {
      parsedSkills = user.skills ? JSON.parse(user.skills) : [];
    } catch (e) {
      parsedSkills = user.skills ? user.skills.split(',').map(s => s.trim()) : [];
    }

    try {
      parsedInterests = user.interests ? JSON.parse(user.interests) : [];
    } catch (e) {
      parsedInterests = user.interests ? user.interests.split(',').map(i => i.trim()) : [];
    }

    let filledFields = 0;
    const fieldsToCheck = ['name', 'email', 'phone', 'education', 'college', 'location', 'bio'];
    fieldsToCheck.forEach(field => {
      if (user[field]) filledFields++;
    });
    if (parsedSkills.length > 0) filledFields++;
    if (parsedInterests.length > 0) filledFields++;
    const completeness = Math.round((filledFields / (fieldsToCheck.length + 2)) * 100);

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || '',
      education: user.education || '',
      college: user.college || '',
      location: user.location || '',
      bio: user.bio || '',
      role: user.role,
      skills: parsedSkills,
      interests: parsedInterests,
      completeness
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
