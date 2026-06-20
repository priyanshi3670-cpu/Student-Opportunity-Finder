const Resume = require('../models/Resume');
const Opportunity = require('../models/Opportunity');

// @desc    Analyze uploaded resume
// @route   POST /api/resume/analyze
// @access  Private
exports.analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a resume file' });
    }

    const filename = req.file.originalname;

    // Dynamic scores simulation
    const formatting = Math.floor(Math.random() * 15) + 80; // 80-95
    const skills = Math.floor(Math.random() * 20) + 70; // 70-90
    const experience = Math.floor(Math.random() * 20) + 75; // 75-95
    const keywords = Math.floor(Math.random() * 25) + 65; // 65-90
    const overall = Math.round((formatting + skills + experience + keywords) / 4);

    const technical_skills = ['React.js', 'Node.js', 'Express', 'JavaScript', 'MySQL', 'CSS'];
    const soft_skills = ['Communication', 'Problem Solving', 'Teamwork', 'Agile'];
    const missing_skills = ['TypeScript', 'Docker', 'AWS', 'Next.js'];

    const suggestions = [
      { 
        type: 'ats', 
        title: 'Keyword Optimization', 
        description: 'Add "TypeScript" and "Docker" to match more jobs in your target field.', 
        action: 'Auto-Add Keywords' 
      },
      { 
        type: 'content', 
        title: 'Quantify Achievements', 
        description: 'Ensure experience bullet points include measurable outcomes (e.g., "improved performance by 20%").', 
        action: 'Rewrite with AI' 
      },
      { 
        type: 'format', 
        title: 'ATS-Friendly Formatting', 
        description: 'Keep headers simple and avoid multi-column templates to ensure standard parser compatibility.', 
        action: 'Fix Formatting' 
      }
    ];

    // Find matching jobs from database
    const activeOpps = await Opportunity.findAll({ limit: 5 });
    let jobMatches = [];

    if (activeOpps && activeOpps.length > 0) {
      jobMatches = activeOpps.map(opp => {
        let matchPercent = 75;
        if (opp.skills) {
          try {
            const oppSkills = JSON.parse(opp.skills);
            const common = oppSkills.filter(s => technical_skills.includes(s));
            matchPercent = Math.round((common.length / Math.max(oppSkills.length, 1)) * 30 + 65);
          } catch (e) {
            // ignore parsing error
          }
        }
        return {
          id: opp.id,
          title: opp.title,
          company: opp.organization || 'Tech Partner',
          location: opp.location || 'Remote',
          type: opp.opportunity_type || 'Internship',
          match: Math.min(100, Math.max(50, matchPercent))
        };
      });
    } else {
      jobMatches = [
        { title: 'Frontend Developer Intern', company: 'TechCorp', location: 'Remote', type: 'Internship', match: 92 },
        { title: 'Full Stack Engineer', company: 'StartupOS', location: 'San Francisco, CA', type: 'Full-time', match: 85 },
        { title: 'React Developer', company: 'InnovateX', location: 'New York, NY', type: 'Contract', match: 78 }
      ];
    }

    // Save to database
    const newResume = await Resume.create({
      user_id: req.user.id,
      filename,
      score: overall,
      formatting_score: formatting,
      skills_score: skills,
      experience_score: experience,
      keywords_score: keywords,
      technical_skills: JSON.stringify(technical_skills),
      soft_skills: JSON.stringify(soft_skills),
      missing_skills: JSON.stringify(missing_skills),
      suggestions: JSON.stringify(suggestions)
    });

    res.status(201).json({
      id: newResume.id,
      filename: newResume.filename,
      created_at: newResume.created_at,
      scoreData: {
        overall,
        formatting,
        skills,
        experience,
        keywords
      },
      extractedSkills: {
        technical: technical_skills,
        soft: soft_skills,
        missing: missing_skills
      },
      suggestions,
      jobs: jobMatches
    });

  } catch (error) {
    console.error("Resume analysis error:", error);
    res.status(500).json({ message: 'Resume analysis failed.' });
  }
};

// @desc    Get resume scans history
// @route   GET /api/resume/history
// @access  Private
exports.getResumeHistory = async (req, res) => {
  try {
    const history = await Resume.findAll({
      where: { user_id: req.user.id },
      order: [['created_at', 'DESC']],
      limit: 10
    });

    const formatted = history.map(item => ({
      id: item.id,
      name: item.filename,
      date: new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      score: item.score,
      status: 'Analyzed'
    }));

    res.json(formatted);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
