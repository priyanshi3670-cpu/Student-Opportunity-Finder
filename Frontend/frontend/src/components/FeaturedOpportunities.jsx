import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiClock, FiBookmark, FiExternalLink } from 'react-icons/fi';
import { HiOutlineHeart, HiHeart } from 'react-icons/hi';

const opportunities = [
  {
    id: 1,
    title: 'Software Engineering Intern',
    organization: 'Google',
    location: 'Remote / USA',
    deadline: 'Apr 15, 2026',
    tags: ['AI', 'Engineering', 'Python'],
    category: 'Internship',
    featured: true,
  },
  {
    id: 2,
    title: 'STEM Research Fellowship',
    organization: 'MIT',
    location: 'Cambridge, MA',
    deadline: 'May 1, 2026',
    tags: ['Research', 'STEM', 'PhD'],
    category: 'Fellowship',
    featured: true,
  },
  {
    id: 3,
    title: 'Global AI Hackathon 2026',
    organization: 'HackClub x OpenAI',
    location: 'Global / Remote',
    deadline: 'Mar 30, 2026',
    tags: ['AI', 'Hackathon', 'Innovation'],
    category: 'Hackathon',
    featured: true,
  },
  {
    id: 4,
    title: 'Tech for Good Scholarship',
    organization: 'Stanford University',
    location: 'Stanford, CA',
    deadline: 'Jun 15, 2026',
    tags: ['Scholarship', 'CS', 'Impact'],
    category: 'Scholarship',
    featured: true,
  },
  {
    id: 5,
    title: 'Data Science Competition',
    organization: 'Kaggle',
    location: 'Remote',
    deadline: 'Apr 30, 2026',
    tags: ['Data Science', 'ML', 'Analytics'],
    category: 'Competition',
    featured: true,
  },
  {
    id: 6,
    title: 'Biomedical Research Program',
    organization: 'Johns Hopkins',
    location: 'Baltimore, MD',
    deadline: 'May 20, 2026',
    tags: ['Biology', 'Research', 'Healthcare'],
    category: 'Research',
    featured: true,
  },
];

const tagColors = {
  AI: 'bg-blue-500/15 text-blue-400',
  Engineering: 'bg-emerald-500/15 text-emerald-400',
  Python: 'bg-yellow-500/15 text-yellow-400',
  Research: 'bg-purple-500/15 text-purple-400',
  STEM: 'bg-cyan-500/15 text-cyan-400',
  PhD: 'bg-rose-500/15 text-rose-400',
  Hackathon: 'bg-orange-500/15 text-orange-400',
  Innovation: 'bg-pink-500/15 text-pink-400',
  Scholarship: 'bg-teal-500/15 text-teal-400',
  CS: 'bg-indigo-500/15 text-indigo-400',
  Impact: 'bg-lime-500/15 text-lime-400',
  'Data Science': 'bg-violet-500/15 text-violet-400',
  ML: 'bg-fuchsia-500/15 text-fuchsia-400',
  Analytics: 'bg-sky-500/15 text-sky-400',
  Biology: 'bg-green-500/15 text-green-400',
  Healthcare: 'bg-red-500/15 text-red-400',
};

const categoryBadge = {
  Internship: 'from-blue-500 to-cyan-500',
  Fellowship: 'from-indigo-500 to-violet-500',
  Hackathon: 'from-purple-500 to-pink-500',
  Scholarship: 'from-emerald-500 to-teal-500',
  Competition: 'from-amber-500 to-orange-500',
  Research: 'from-rose-500 to-red-500',
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const FeaturedOpportunities = () => {
  const [saved, setSaved] = useState({});

  const toggleSave = (id) => {
    setSaved((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="featured" className="relative py-24 sm:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-950/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-medium text-accent-400 glass rounded-full mb-4">
            🔥 Trending Now
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Featured <span className="gradient-text">Opportunities</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Hand-picked opportunities from top organizations. Don't miss these trending picks!
          </p>
        </motion.div>

        {/* Opportunities Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {opportunities.map((opp) => (
            <motion.div
              key={opp.id}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="group glass rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-500"
            >
              {/* Category badge top bar */}
              <div className={`h-1 bg-gradient-to-r ${categoryBadge[opp.category]}`} />

              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${categoryBadge[opp.category]} text-white`}>
                    {opp.category}
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => toggleSave(opp.id)}
                    className="p-1.5 rounded-full hover:bg-white/5 transition-colors"
                  >
                    {saved[opp.id] ? (
                      <HiHeart className="w-5 h-5 text-rose-500" />
                    ) : (
                      <HiOutlineHeart className="w-5 h-5 text-dark-400 group-hover:text-dark-300" />
                    )}
                  </motion.button>
                </div>

                {/* Title & Org */}
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-primary-300 transition-colors">
                  {opp.title}
                </h3>
                <p className="text-sm text-dark-400 font-medium mb-4">{opp.organization}</p>

                {/* Meta */}
                <div className="flex flex-wrap gap-3 mb-4 text-sm text-dark-400">
                  <span className="flex items-center gap-1.5">
                    <FiMapPin className="w-3.5 h-3.5" /> {opp.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FiClock className="w-3.5 h-3.5" /> {opp.deadline}
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {opp.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs font-medium px-2.5 py-1 rounded-lg ${tagColors[tag] || 'bg-white/10 text-dark-300'}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300"
                  >
                    View Details
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-4 py-2.5 text-sm font-medium text-dark-300 glass rounded-xl hover:bg-white/10 transition-all duration-300 flex items-center gap-1.5"
                  >
                    <FiBookmark className="w-4 h-4" />
                    Save
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary inline-flex items-center gap-2"
          >
            View All Opportunities
            <FiExternalLink className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedOpportunities;
