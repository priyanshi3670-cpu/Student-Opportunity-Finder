import { motion } from 'framer-motion';
import {
  FiSearch,
  FiTarget,
  FiClipboard,
  FiBell,
  FiMap,
  FiTrendingUp,
} from 'react-icons/fi';

const features = [
  {
    icon: FiSearch,
    title: 'Smart Opportunity Search',
    description: 'AI-powered search that finds the most relevant opportunities based on your profile and preferences.',
    color: 'from-blue-500 to-cyan-500',
    shadowColor: 'shadow-blue-500/20',
  },
  {
    icon: FiTarget,
    title: 'Personalized Recommendations',
    description: 'Get curated opportunities matched to your skills, interests, and career goals automatically.',
    color: 'from-purple-500 to-pink-500',
    shadowColor: 'shadow-purple-500/20',
  },
  {
    icon: FiClipboard,
    title: 'Application Tracker',
    description: 'Track all your applications in one dashboard — from submitted to accepted, never lose track.',
    color: 'from-emerald-500 to-teal-500',
    shadowColor: 'shadow-emerald-500/20',
  },
  {
    icon: FiBell,
    title: 'Deadline Reminder System',
    description: 'Smart notifications and reminders so you never miss an important deadline again.',
    color: 'from-amber-500 to-orange-500',
    shadowColor: 'shadow-amber-500/20',
  },
  {
    icon: FiMap,
    title: 'Preparation Roadmaps',
    description: 'Step-by-step roadmaps to prepare for interviews, applications, and competition readiness.',
    color: 'from-rose-500 to-red-500',
    shadowColor: 'shadow-rose-500/20',
  },
  {
    icon: FiTrendingUp,
    title: 'Skill Gap Analyzer',
    description: 'Identify skill gaps and get resources to upskill before applying for top opportunities.',
    color: 'from-indigo-500 to-violet-500',
    shadowColor: 'shadow-indigo-500/20',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const FeaturesSection = () => {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-medium text-primary-400 glass rounded-full mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Powerful <span className="gradient-text">Platform Features</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Everything you need to discover, prepare for, and land the best opportunities.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="group glass rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
            >
              {/* Hover glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

              {/* Icon */}
              <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg ${feature.shadowColor} group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="relative text-xl font-bold text-white mb-3 group-hover:text-primary-300 transition-colors">
                {feature.title}
              </h3>
              <p className="relative text-dark-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
