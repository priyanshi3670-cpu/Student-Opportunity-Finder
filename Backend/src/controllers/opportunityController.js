const Opportunity = require('../models/Opportunity');
const User = require('../models/User');
const Application = require('../models/Application');

// @desc    Create new opportunity
// @route   POST /api/opportunities
// @access  Private/Employer
exports.createOpportunity = async (req, res) => {
  try {
    const { title, description, type, location, deadline, requirements, stipend, category, skills } = req.body;

    const serializedSkills = Array.isArray(skills) ? JSON.stringify(skills) : (skills || '');

    const opportunity = await Opportunity.create({
      title,
      description,
      type: type ? type.toLowerCase() : 'internship',
      location: location || 'Remote',
      deadline: deadline || null,
      requirements: requirements || '',
      stipend: stipend || 'Unpaid',
      category: category || type || 'Internship',
      skills: serializedSkills,
      employer_id: req.user.id
    });

    res.status(201).json(opportunity);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all opportunities
// @route   GET /api/opportunities
// @access  Public
exports.getOpportunities = async (req, res) => {
  try {
    const { type, location, category, employer_id } = req.query;
    const where = {};

    if (type) where.type = type.toLowerCase();
    if (location) where.location = location;
    if (category) where.category = category;
    if (employer_id) where.employer_id = employer_id;

    const opportunities = await Opportunity.findAll({
      where,
      include: [
        { model: User, as: 'employer', attributes: ['name', 'email'] },
        { model: Application, attributes: ['id'] }
      ],
      order: [['created_at', 'DESC']]
    });

    const parsedOpportunities = opportunities.map(opp => {
      let parsed = [];
      if (opp.skills) {
        try {
          parsed = JSON.parse(opp.skills);
        } catch (e) {
          parsed = opp.skills.split(',').map(s => s.trim()).filter(Boolean);
        }
      }
      const capitalizedType = opp.type ? opp.type.charAt(0).toUpperCase() + opp.type.slice(1) : '';
      const oppJson = opp.toJSON();
      oppJson.skills = parsed;
      oppJson.type = capitalizedType;
      // Get real applicants count from database association
      oppJson.applicants = opp.Applications ? opp.Applications.length : 0;
      // Mock properties for frontend layout match
      oppJson.matchPercent = oppJson.matchPercent || Math.floor(Math.random() * 40) + 60;
      oppJson.trending = oppJson.trending !== undefined ? oppJson.trending : (Math.random() > 0.6);
      oppJson.verified = true;
      oppJson.postedAt = oppJson.created_at;
      oppJson.organization = opp.employer ? opp.employer.name : 'Unknown Corp';
      return oppJson;
    });

    res.json(parsedOpportunities);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single opportunity
// @route   GET /api/opportunities/:id
// @access  Public
exports.getOpportunityById = async (req, res) => {
  try {
    const opportunity = await Opportunity.findByPk(req.params.id, {
      include: [{ model: User, as: 'employer', attributes: ['name', 'email'] }]
    });

    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found' });
    }

    let parsed = [];
    if (opportunity.skills) {
      try {
        parsed = JSON.parse(opportunity.skills);
      } catch (e) {
        parsed = opportunity.skills.split(',').map(s => s.trim()).filter(Boolean);
      }
    }
    const capitalizedType = opportunity.type ? opportunity.type.charAt(0).toUpperCase() + opportunity.type.slice(1) : '';
    const oppJson = opportunity.toJSON();
    oppJson.skills = parsed;
    oppJson.type = capitalizedType;
    oppJson.matchPercent = 85;
    oppJson.trending = true;
    oppJson.verified = true;
    oppJson.postedAt = oppJson.created_at;
    oppJson.organization = opportunity.employer ? opportunity.employer.name : 'Unknown Corp';

    res.json(oppJson);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update opportunity
// @route   PUT /api/opportunities/:id
// @access  Private/Employer
exports.updateOpportunity = async (req, res) => {
  try {
    let opportunity = await Opportunity.findByPk(req.params.id);

    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found' });
    }

    // Make sure user is owner
    if (opportunity.employer_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'User not authorized' });
    }

    opportunity = await opportunity.update(req.body);

    res.json(opportunity);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete opportunity
// @route   DELETE /api/opportunities/:id
// @access  Private/Employer
exports.deleteOpportunity = async (req, res) => {
  try {
    const opportunity = await Opportunity.findByPk(req.params.id);

    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found' });
    }

    // Make sure user is owner
    if (opportunity.employer_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await opportunity.destroy();

    res.json({ message: 'Opportunity removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
