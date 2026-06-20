import { motion } from 'framer-motion';
import { FiCpu, FiTarget, FiMap } from 'react-icons/fi';

const features = [
  {
    icon: FiCpu,
    title: 'AI Resume Analyzer',
    description: 'Get instant feedback on your resume. Our AI scans for keywords, formatting, and impact to help you pass Applicant Tracking Systems (ATS).',
    color: 'from-blue-500 to-indigo-500',
    shadowColor: 'shadow-blue-500/20'
  },
  {
    icon: FiTarget,
    title: 'Skill Gap Analyzer',
    description: 'Discover the skills you are missing for your dream role. We analyze job descriptions and provide a personalized learning path.',
    color: 'from-purple-500 to-pink-500',
    shadowColor: 'shadow-purple-500/20'
  },
  {
    icon: FiMap,
    title: 'Career Roadmap Generator',
    description: 'Not sure what to do next? Enter your career goals and our AI will generate a step-by-step roadmap to get you there.',
    color: 'from-emerald-500 to-teal-500',
    shadowColor: 'shadow-emerald-500/20'
  }
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } }
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const AIFeatures = () => {
  return (
    <section id="ai-features" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium text-accent-400 glass rounded-full mb-4">
            <FiCpu className="w-4 h-4" /> Powered by AI
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Supercharge Your <span className="gradient-text">Career Growth</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Leverage advanced artificial intelligence to optimize your profile, identify missing skills, and chart your path to success.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className={`group relative glass-strong rounded-3xl p-8 hover:${feature.shadowColor} hover:shadow-2xl transition-all duration-500`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`} />
              
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg ${feature.shadowColor} group-hover:scale-110 transition-transform duration-500`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:gradient-text transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-dark-300 leading-relaxed mb-6">
                {feature.description}
              </p>
              
              <a href="#" className="inline-flex items-center gap-2 text-primary-400 font-medium group-hover:text-white transition-colors">
                Try it now <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AIFeatures;
