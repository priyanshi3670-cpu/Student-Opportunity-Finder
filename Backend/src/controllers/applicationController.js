const Application = require('../models/Application');
const Opportunity = require('../models/Opportunity');
const User = require('../models/User');

// @desc    Apply to an opportunity
// @route   POST /api/applications/:opportunityId
// @access  Private/Student
exports.applyToOpportunity = async (req, res) => {
  try {
    const opportunityId = req.params.opportunityId;
    const studentId = req.user.id;

    // Check if opportunity exists
    const opportunity = await Opportunity.findByPk(opportunityId);
    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      where: { student_id: studentId, opportunity_id: opportunityId }
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied to this opportunity' });
    }

    const { resume_url } = req.body;

    const application = await Application.create({
      student_id: studentId,
      opportunity_id: opportunityId,
      resume_url
    });

    res.status(201).json(application);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get current student's applications
// @route   GET /api/applications/my
// @access  Private/Student
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.findAll({
      where: { student_id: req.user.id },
      include: [
        { 
          model: Opportunity, 
          as: 'opportunity',
          include: [{ model: User, as: 'employer', attributes: ['name'] }]
        }
      ],
      order: [['created_at', 'DESC']]
    });

    const parsedApplications = applications.map(app => {
      const appJson = app.toJSON();
      if (appJson.opportunity) {
        appJson.opportunity.organization = appJson.opportunity.employer ? appJson.opportunity.employer.name : 'Unknown Corp';
        appJson.opportunity.category = appJson.opportunity.category || 'Internship';
        appJson.opportunity.skills = appJson.opportunity.skills ? JSON.parse(appJson.opportunity.skills) : [];
      }
      return appJson;
    });

    res.json(parsedApplications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get applications for an employer's opportunity
// @route   GET /api/applications/opportunity/:opportunityId
// @access  Private/Employer
exports.getOpportunityApplications = async (req, res) => {
  try {
    const opportunity = await Opportunity.findByPk(req.params.opportunityId);

    if (!opportunity) {
      return res.status(404).json({ message: 'Opportunity not found' });
    }

    // Auth check
    if (opportunity.employer_id !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'User not authorized' });
    }

    const applications = await Application.findAll({
      where: { opportunity_id: req.params.opportunityId },
      include: [{ model: User, as: 'student', attributes: ['name', 'email', 'bio', 'skills'] }],
      order: [['created_at', 'DESC']]
    });

    const parsedApplications = applications.map(app => {
      const appJson = app.toJSON();
      if (appJson.student && appJson.student.skills) {
        try {
          appJson.student.skills = JSON.parse(appJson.student.skills);
        } catch (e) {
          appJson.student.skills = appJson.student.skills.split(',').map(s => s.trim()).filter(Boolean);
        }
      } else if (appJson.student) {
        appJson.student.skills = [];
      }
      return appJson;
    });

    res.json(parsedApplications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update application status
// @route   PUT /api/applications/:id
// @access  Private/Employer
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    let application = await Application.findByPk(req.params.id, {
      include: [{ model: Opportunity, as: 'opportunity' }]
    });

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Auth check (only employer of this opportunity, the applying student, or admin)
    if (
      application.opportunity.employer_id !== req.user.id && 
      application.student_id !== req.user.id && 
      req.user.role !== 'admin'
    ) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    application.status = status;
    await application.save();

    res.json(application);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
