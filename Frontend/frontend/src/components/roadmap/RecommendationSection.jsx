import { motion } from 'framer-motion';
import { FiBriefcase, FiArrowRight } from 'react-icons/fi';

const RecommendationSection = ({ career }) => {
  // Mock opportunities based on the career category
  const opportunities = [
    { id: 1, title: `${career.category} Intern`, company: 'TechNova', type: 'Internship' },
    { id: 2, title: `Junior ${career.category} Dev`, company: 'Startup.co', type: 'Full-time' },
    { id: 3, title: `${career.category} Open Source`, company: 'Global Hackathon', type: 'Hackathon' },
  ];

  return (
    <div className="glass-strong rounded-3xl p-6 border border-white/5 bg-gradient-to-b from-dark-900/50 to-primary-900/10">
      <h3 className="text-lg font-bold text-white mb-6">Recommended for You</h3>

      <div className="space-y-4">
        {opportunities.map((opp, index) => (
          <motion.div
            key={opp.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group flex flex-col p-4 bg-dark-950/50 hover:bg-white/5 border border-white/5 rounded-2xl transition-colors cursor-pointer relative overflow-hidden"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <h4 className="text-sm font-bold text-white mb-1 group-hover:text-primary-300 transition-colors">
              {opp.title}
            </h4>
            <div className="flex items-center gap-2 text-xs text-dark-400 font-medium">
              <FiBriefcase className="w-3.5 h-3.5" />
              {opp.company} • <span className="text-primary-400">{opp.type}</span>
            </div>
            
            <div className="mt-3 flex justify-end">
              <button className="text-xs font-bold text-white flex items-center gap-1 group-hover:text-primary-400 transition-colors">
                View <FiArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      
      <button className="w-full mt-6 py-3 glass rounded-xl text-sm font-semibold text-white hover:bg-white/10 transition-colors border border-white/10">
        Browse All Matches
      </button>
    </div>
  );
};

export default RecommendationSection;
