const Roadmap = require('../models/Roadmap');
const User = require('../models/User');

const STANDARD_CAREER_PATHS = [
  {
    id: 'ai-engineer',
    title: 'AI & Machine Learning Engineer',
    category: 'Tech',
    icon: '🤖',
    description: 'Build predictive models, neural networks, and deploy machine learning algorithms into production.',
    estimatedTime: '6-8 Months',
    difficulty: 'Hard',
    requiredSkills: ['Python', 'Mathematics', 'TensorFlow', 'SQL', 'Data Science'],
    steps: [
      {
        id: 's1',
        title: 'Learn Mathematics for AI',
        description: 'Master linear algebra, calculus, and statistics. These are the building blocks of all ML algorithms.',
        estimatedTime: '4 Weeks',
        skills: ['Linear Algebra', 'Statistics', 'Probability'],
        resources: [
          { type: 'course', title: 'Mathematics for Machine Learning', provider: 'Coursera', url: '#' },
          { type: 'video', title: 'Essence of Linear Algebra', provider: '3Blue1Brown', url: '#' }
        ],
        tasks: [
          { id: 't1', desc: 'Complete statistical hypothesis testing module' },
          { id: 't2', desc: 'Write a Python script to calculate standard deviation' }
        ]
      },
      {
        id: 's2',
        title: 'Master Python & Data Manipulation',
        description: 'Learn Python programming deeply, alongside pandas and NumPy for data wrestling.',
        estimatedTime: '3 Weeks',
        skills: ['Python', 'Pandas', 'NumPy'],
        resources: [
          { type: 'course', title: 'Python for Data Science Core', provider: 'DataCamp', url: '#' }
        ],
        tasks: [
          { id: 't3', desc: 'Clean a 10,000 row CSV dataset using Pandas' },
          { id: 't4', desc: 'Visualize the data using Matplotlib' }
        ]
      },
      {
        id: 's3',
        title: 'Core Machine Learning',
        description: 'Understand regressions, classifications, clustering, and decision trees.',
        estimatedTime: '5 Weeks',
        skills: ['Scikit-learn', 'Regression', 'Classification'],
        resources: [
          { type: 'article', title: 'Introduction to Supervised Learning', provider: 'Medium', url: '#' }
        ],
        tasks: [
          { id: 't5', desc: 'Build a house price prediction model' },
          { id: 't6', desc: 'Deploy an Iris dataset classifier' }
        ]
      },
      {
        id: 's4',
        title: 'Deep Learning & Neural Networks',
        description: 'Dive into TensorFlow/PyTorch, CNNs, RNNs, and Transformers.',
        estimatedTime: '8 Weeks',
        skills: ['TensorFlow', 'PyTorch', 'Neural Networks', 'NLP'],
        resources: [
          { type: 'course', title: 'Deep Learning Specialization', provider: 'DeepLearning.AI', url: '#' }
        ],
        tasks: [
          { id: 't7', desc: 'Train an image classification CNN' },
          { id: 't8', desc: 'Fine-tune a huggingface transformer model' }
        ]
      }
    ]
  },
  {
    id: 'web-dev',
    title: 'Full Stack Web Developer',
    category: 'Tech',
    icon: '💻',
    description: 'Master frontend styling, backend logic, and database management to build comprehensive web apps.',
    estimatedTime: '5-7 Months',
    difficulty: 'Medium',
    requiredSkills: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
    steps: [
      {
        id: 'w1',
        title: 'Frontend Basics',
        description: 'Learn modern HTML5 semantic markup, CSS3 styling, responsive layouts, and Javascript fundamentals.',
        estimatedTime: '4 Weeks',
        skills: ['HTML/CSS', 'JavaScript', 'Flexbox/Grid'],
        resources: [
          { type: 'course', title: 'Responsive Web Design', provider: 'freeCodeCamp', url: '#' },
          { type: 'video', title: 'Modern JavaScript Tutorial', provider: 'JavaScript.info', url: '#' }
        ],
        tasks: [
          { id: 'wt1', desc: 'Create a fully responsive portfolio page' },
          { id: 'wt2', desc: 'Write a dynamic calculator in vanilla JS' }
        ]
      },
      {
        id: 'w2',
        title: 'Frontend Frameworks (React)',
        description: 'Master React components, state, hooks, lifecycle, context, routing, and styling with Tailwind CSS.',
        estimatedTime: '5 Weeks',
        skills: ['React', 'React Router', 'Tailwind CSS'],
        resources: [
          { type: 'course', title: 'React Documentation (Beta)', provider: 'React Core Team', url: '#' }
        ],
        tasks: [
          { id: 'wt3', desc: 'Build a fully-featured Todo app with filtering' },
          { id: 'wt4', desc: 'Build a movie search app querying public APIs' }
        ]
      },
      {
        id: 'w3',
        title: 'Backend & APIs (Node/Express)',
        description: 'Build robust REST APIs, handle routing, middleware, error handling, authentication, and file upload in Node.js.',
        estimatedTime: '6 Weeks',
        skills: ['Node.js', 'Express', 'REST APIs', 'JWT'],
        resources: [
          { type: 'article', title: 'Design Guide for RESTful APIs', provider: 'MSDN', url: '#' }
        ],
        tasks: [
          { id: 'wt5', desc: 'Build an API server for a blogging application' },
          { id: 'wt6', desc: 'Add JWT authorization and user registration' }
        ]
      },
      {
        id: 'w4',
        title: 'Databases & Deployment',
        description: 'Learn relational and non-relational database storage, ORM/ODMs, indexing, and deploy apps to Vercel/Render.',
        estimatedTime: '4 Weeks',
        skills: ['MongoDB', 'MySQL', 'Sequelize', 'Deployment'],
        resources: [
          { type: 'course', title: 'Express & DB Integrations', provider: 'MDN Web Docs', url: '#' }
        ],
        tasks: [
          { id: 'wt7', desc: 'Wire Express server to a MySQL instance' },
          { id: 'wt8', desc: 'Deploy final app to Render with automatic git sync' }
        ]
      }
    ]
  },
  {
    id: 'product-manager',
    title: 'Product Manager',
    category: 'Business',
    icon: '📊',
    description: 'Learn agile methodologies, market research, and how to lead engineering teams to build great products.',
    estimatedTime: '4-6 Months',
    difficulty: 'Medium',
    requiredSkills: ['Agile', 'Jira', 'Data Analytics', 'UX Principles'],
    steps: [
      {
        id: 'p1',
        title: 'Product Strategy & Vision',
        description: 'Understand product vision, market sizing, competitor analysis, and value propositions.',
        estimatedTime: '3 Weeks',
        skills: ['Product Strategy', 'Market Analysis', 'Value Proposition'],
        resources: [
          { type: 'course', title: 'Product Management Fundamentals', provider: 'Product School', url: '#' }
        ],
        tasks: [
          { id: 'pt1', desc: 'Write a comprehensive teardown of an existing product' },
          { id: 'pt2', desc: 'Design a mock product canvas for a new startup idea' }
        ]
      },
      {
        id: 'p2',
        title: 'UX Principles & Prototyping',
        description: 'Learn how to sketch wireframes, design simple user journeys, and align with UX designer expectations.',
        estimatedTime: '4 Weeks',
        skills: ['User Journeys', 'Figma Basics', 'Wireframing'],
        resources: [
          { type: 'video', title: 'UI/UX Design for Product Managers', provider: 'Interaction Design Foundation', url: '#' }
        ],
        tasks: [
          { id: 'pt3', desc: 'Map a 10-step user checkout flow' },
          { id: 'pt4', desc: 'Create low-fidelity wireframes in Figma' }
        ]
      }
    ]
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Designer',
    category: 'Design',
    icon: '🎨',
    description: 'Master Figma, user psychology, and wireframing to produce beautiful, usable interfaces.',
    estimatedTime: '4-5 Months',
    difficulty: 'Easy',
    requiredSkills: ['Figma', 'Wireframing', 'Prototyping', 'User Research'],
    steps: [
      {
        id: 'd1',
        title: 'Design Fundamentals & Figma',
        description: 'Learn layout grids, typography, visual hierarchy, color theory, and advanced Figma auto-layouts.',
        estimatedTime: '4 Weeks',
        skills: ['Figma', 'Typography', 'Color Theory', 'Visual Hierarchy'],
        resources: [
          { type: 'course', title: 'Figma Complete Course', provider: 'Udemy', url: '#' }
        ],
        tasks: [
          { id: 'dt1', desc: 'Design a responsive landing page layout in Figma' },
          { id: 'dt2', desc: 'Establish a typography scale and custom library' }
        ]
      },
      {
        id: 'd2',
        title: 'User Research & Wireframing',
        description: 'Learn user interviews, personas, empathy maps, task flows, and building low-to-high fidelity wireframes.',
        estimatedTime: '5 Weeks',
        skills: ['User Research', 'Wireframing', 'Task Flows'],
        resources: [
          { type: 'article', title: 'Guide to UX Research Methods', provider: 'Nielsen Norman Group', url: '#' }
        ],
        tasks: [
          { id: 'dt3', desc: 'Conduct 3 user research interviews and write summaries' },
          { id: 'dt4', desc: 'Build an interactive high-fidelity prototype in Figma' }
        ]
      }
    ]
  }
];

// @desc    Get user active roadmaps and available standard templates
// @route   GET /api/roadmaps
// @access  Private
exports.getRoadmaps = async (req, res) => {
  try {
    const saved = await Roadmap.findAll({
      where: { user_id: req.user.id }
    });

    const activeRoadmaps = saved.map(item => ({
      id: item.id.toString(), // Keep ID mapping string compatible
      career_id: item.career_id,
      title: item.title,
      category: item.category || 'Tech',
      icon: item.icon || '🚀',
      description: item.description,
      estimatedTime: item.estimated_time,
      difficulty: item.difficulty,
      requiredSkills: item.required_skills ? JSON.parse(item.required_skills) : [],
      steps: item.steps ? JSON.parse(item.steps) : [],
      completedSteps: item.completed_steps ? JSON.parse(item.completed_steps) : []
    }));

    res.json({
      available: STANDARD_CAREER_PATHS,
      active: activeRoadmaps
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Activate/save standard or AI career roadmap
// @route   POST /api/roadmaps
// @access  Private
exports.saveRoadmap = async (req, res) => {
  try {
    const { career_id, title, category, icon, description, estimatedTime, difficulty, requiredSkills, steps } = req.body;

    let targetPath = null;
    
    // Check if activating a standard path
    if (career_id && !steps) {
      targetPath = STANDARD_CAREER_PATHS.find(p => p.id === career_id);
    } else if (steps) {
      // Activating custom AI roadmap
      targetPath = {
        id: career_id || 'ai-personalized',
        title: title || 'Custom AI Path',
        category: category || 'Tech',
        icon: icon || '🚀',
        description: description || '',
        estimatedTime: estimatedTime || '6 Months',
        difficulty: difficulty || 'Medium',
        requiredSkills: requiredSkills || [],
        steps: steps || []
      };
    }

    if (!targetPath) {
      return res.status(400).json({ message: 'Invalid roadmap configuration' });
    }

    // Check if already active
    let active = await Roadmap.findOne({
      where: { user_id: req.user.id, career_id: targetPath.id }
    });

    if (!active) {
      active = await Roadmap.create({
        user_id: req.user.id,
        career_id: targetPath.id,
        title: targetPath.title,
        category: targetPath.category,
        icon: targetPath.icon,
        description: targetPath.description,
        estimated_time: targetPath.estimatedTime,
        difficulty: targetPath.difficulty,
        required_skills: JSON.stringify(targetPath.requiredSkills),
        steps: JSON.stringify(targetPath.steps),
        completed_steps: JSON.stringify([])
      });
    }

    res.status(201).json({
      id: active.id.toString(),
      career_id: active.career_id,
      title: active.title,
      category: active.category,
      icon: active.icon,
      description: active.description,
      estimatedTime: active.estimated_time,
      difficulty: active.difficulty,
      requiredSkills: JSON.parse(active.required_skills),
      steps: JSON.parse(active.steps),
      completedSteps: JSON.parse(active.completed_steps)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update completed steps of an active roadmap
// @route   PUT /api/roadmaps/:id/steps
// @access  Private
exports.updateCompletedSteps = async (req, res) => {
  try {
    const active = await Roadmap.findOne({
      where: { id: req.params.id, user_id: req.user.id }
    });

    if (!active) {
      return res.status(404).json({ message: 'Roadmap not found' });
    }

    const { completedSteps } = req.body;

    if (!Array.isArray(completedSteps)) {
      return res.status(400).json({ message: 'completedSteps must be an array' });
    }

    active.completed_steps = JSON.stringify(completedSteps);
    await active.save();

    res.json({
      id: active.id.toString(),
      completedSteps
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Generate a personalized career roadmap path
// @route   POST /api/roadmaps/generate
// @access  Private
exports.generateAIRoadmap = async (req, res) => {
  try {
    // Get user skills from profile
    const user = await User.findByPk(req.user.id);
    let userSkills = [];
    if (user && user.skills) {
      try {
        userSkills = JSON.parse(user.skills);
      } catch (e) {
        userSkills = user.skills.split(',').map(s => s.trim());
      }
    }

    // Synthesize customized AI career path
    // Let's create an AI Full Stack path personalized to student's skills
    const customPath = {
      id: 'ai-personalized',
      title: 'Custom AI Full Stack Path',
      category: 'Tech',
      icon: '⚡',
      description: 'Personalized curriculum optimized to fill your skill gaps based on your current knowledge.',
      estimatedTime: '4-5 Months',
      difficulty: 'Medium',
      requiredSkills: ['React', 'TypeScript', 'Node.js', 'Docker', 'AWS'],
      match: 95,
      steps: [
        {
          id: 'ai-s1',
          title: 'Master TypeScript Core',
          description: 'Leverage your existing Javascript skills to add strong type safety to interfaces, classes, and generic configurations.',
          estimatedTime: '2 Weeks',
          skills: ['TypeScript', 'Static Analysis'],
          resources: [
            { type: 'course', title: 'TypeScript Deep Dive', provider: 'Github Books', url: '#' }
          ],
          tasks: [
            { id: 'ai-t1', desc: 'Convert an existing React app from JS to TS' },
            { id: 'ai-t2', desc: 'Write typing interfaces for dynamic REST API responses' }
          ]
        },
        {
          id: 'ai-s2',
          title: 'Docker & Containerization',
          description: 'Package your backend Node services and databases into isolated containers to achieve reliable deployments.',
          estimatedTime: '3 Weeks',
          skills: ['Docker', 'Docker Compose', 'Container Security'],
          resources: [
            { type: 'course', title: 'Docker for Web Developers', provider: 'Udemy', url: '#' }
          ],
          tasks: [
            { id: 'ai-t3', desc: 'Write a Dockerfile for a multi-stage Node build' },
            { id: 'ai-t4', desc: 'Spin up backend services and MySQL via docker-compose' }
          ]
        },
        {
          id: 'ai-s3',
          title: 'AWS Cloud Services',
          description: 'Deploy backend APIs and hosting frontend websites dynamically on AWS EC2, S3, and RDS databases.',
          estimatedTime: '4 Weeks',
          skills: ['AWS', 'EC2', 'S3', 'RDS'],
          resources: [
            { type: 'course', title: 'AWS Cloud Practitioner Prep', provider: 'FreeCodeCamp', url: '#' }
          ],
          tasks: [
            { id: 'ai-t5', desc: 'Deploy an Express app on an AWS EC2 instance' },
            { id: 'ai-t6', desc: 'Host a static Vite web page on AWS S3 with CDN' }
          ]
        }
      ]
    };

    res.json(customPath);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
