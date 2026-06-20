// Existing Opportunities
export const mockOpportunities = [
  {
    id: 1,
    title: 'Software Engineering Intern',
    organization: 'Google',
    location: 'Remote',
    deadline: '2026-04-15',
    category: 'Internship',
    skills: ['AI', 'Python', 'C++'],
    description: 'Join Google\'s SWE team to build scalable infrastructure and intelligent algorithms. Work alongside world-class engineers.',
    matchPercent: 95,
    trending: true,
    verified: true,
    postedAt: '2026-03-15',
    stipend: '$8,000/mo',
    experienceLevel: 'Entry Level'
  },
  {
    id: 2,
    title: 'STEM Research Fellowship',
    organization: 'MIT Research Lab',
    location: 'Global',
    deadline: '2026-05-01',
    category: 'Fellowship',
    skills: ['Research', 'Data Analysis', 'ML'],
    description: 'A prestigious fellowship program for undergraduate researchers focusing on next-generation artificial intelligence technologies.',
    matchPercent: 88,
    trending: true,
    verified: true,
    postedAt: '2026-03-10',
    stipend: 'Fully Funded',
    experienceLevel: 'Undergraduate'
  },
  {
    id: 3,
    title: 'Global AI Hackathon 2026',
    organization: 'OpenAI x HackClub',
    location: 'Remote',
    deadline: '2026-03-30',
    category: 'Hackathon',
    skills: ['AI', 'Web Dev', 'Design'],
    description: 'Build the future of AI. Compete with top student hackers worldwide for $50,000 in prizes and mentorship opportunities.',
    matchPercent: 92,
    trending: true,
    verified: true,
    postedAt: '2026-03-18',
    stipend: '$50k Prize Pool',
    experienceLevel: 'All Levels'
  },
  {
    id: 4,
    title: 'Product Management Intern',
    organization: 'Stripe',
    location: 'Remote',
    deadline: '2026-04-20',
    category: 'Internship',
    skills: ['Product', 'Business', 'Finance'],
    description: 'Help design and ship products that shape the future of internet commerce. Perfect for business and technical students.',
    matchPercent: 75,
    trending: false,
    verified: true,
    postedAt: '2026-03-19',
    stipend: '$7,500/mo',
    experienceLevel: 'Entry Level'
  },
  {
    id: 7,
    title: 'Frontend Developer Intern',
    organization: 'Vercel',
    location: 'Remote',
    deadline: '2026-04-10',
    category: 'Internship',
    skills: ['Web Dev', 'React', 'Tailwind'],
    description: 'Help build the fastest frontend experiences on the web. Deep dive into React Server Components and Edge computing.',
    matchPercent: 100,
    trending: true,
    verified: true,
    postedAt: '2026-03-20',
    stipend: '$6,000/mo',
    experienceLevel: 'Student'
  },
  {
    id: 10,
    title: 'Web3 Innovation Hackathon',
    organization: 'Ethereum Foundation',
    location: 'Global',
    deadline: '2026-05-20',
    category: 'Hackathon',
    skills: ['Web Dev', 'Blockchain'],
    description: 'Build decentralized applications that solve real user problems. Mentorship from core Ethereum developers.',
    matchPercent: 82,
    trending: false,
    verified: true,
    postedAt: '2026-03-01',
    stipend: 'Grants Available',
    experienceLevel: 'Intermediate'
  }
];

// User Mock Data for Dashboard
export const mockUser = {
  name: "Alex",
  fullName: "Alex Johnson",
  email: "alex.j@university.edu",
  avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
  skills: ["React", "JavaScript", "Python", "UI Design"],
  stats: {
    viewed: 142,
    saved: 12,
    applied: 5,
    upcomingDeadlines: 3
  }
};

// Application Data 
export const mockApplications = [
  {
    id: 101,
    opportunity: mockOpportunities[0], // Google SWE
    status: 'Under Review',
    appliedDate: '2026-03-18'
  },
  {
    id: 102,
    opportunity: mockOpportunities[4], // Vercel Frontend
    status: 'Accepted',
    appliedDate: '2026-02-28'
  },
  {
    id: 103,
    opportunity: mockOpportunities[3], // Stripe PM
    status: 'Rejected',
    appliedDate: '2026-02-15'
  },
  {
    id: 104,
    opportunity: mockOpportunities[5], // Web3 Hackathon
    status: 'Applied',
    appliedDate: '2026-03-20'
  }
];

// Activity Feed Mock Data
export const mockActivities = [
  {
    id: 201,
    type: 'deadline',
    message: 'Global AI Hackathon 2026 deadline is in 3 days!',
    time: '2 hours ago',
    read: false
  },
  {
    id: 202,
    type: 'status',
    message: 'Your application to Vercel was Accepted 🎉',
    time: '1 day ago',
    read: true
  },
  {
    id: 203,
    type: 'match',
    message: 'New 95% match found: Software Engineering Intern at Google.',
    time: '2 days ago',
    read: true
  }
];
