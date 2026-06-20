const CommunityPost = require('../models/CommunityPost');
const User = require('../models/User');

// @desc    Get all community posts
// @route   GET /api/community
// @access  Public
exports.getPosts = async (req, res) => {
  try {
    const posts = await CommunityPost.findAll({
      include: [{ model: User, as: 'user', attributes: ['name', 'profile_picture'] }],
      order: [['created_at', 'DESC']]
    });
    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create community post
// @route   POST /api/community
// @access  Private
exports.createPost = async (req, res) => {
  try {
    const { content, image_url } = req.body;
    const post = await CommunityPost.create({
      content,
      image_url,
      user_id: req.user.id
    });
    res.status(201).json(post);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
