export const careerPaths = [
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
    steps: [] // Mock truncated for brevity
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
    steps: [] // Mock truncated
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
    steps: [] // Mock truncated
  }
];
