import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiExternalLink } from 'react-icons/fi';

const JobMatch = ({ jobs }) => {
  return (
    <div className="glass-strong rounded-3xl p-6 sm:p-8 h-full border border-white/5 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Top Job Matches</h3>
        <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md">Live</span>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
        {jobs.map((job, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className="p-4 bg-dark-900/50 hover:bg-white/5 border border-white/5 hover:border-white/10 rounded-2xl transition-all duration-300 cursor-pointer group flex flex-col"
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-base font-bold text-white group-hover:text-primary-400 transition-colors line-clamp-1">
                {job.title}
              </h4>
              <div className="flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-500/30 px-2 py-1 rounded-lg shrink-0">
                <span className="text-xs font-bold text-emerald-400">{job.match}% Match</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-dark-300 font-medium mb-3">
              <FiBriefcase className="w-3.5 h-3.5 text-dark-400" />
              {job.company}
              <span className="text-dark-600">•</span>
              <FiMapPin className="w-3.5 h-3.5 text-dark-400" />
              <span className="truncate">{job.location}</span>
            </div>

            <div className="mt-auto flex justify-between items-center pt-3 border-t border-white/5">
              <span className="text-xs text-dark-400">{job.type}</span>
              <button className="text-xs font-semibold text-white group-hover:text-primary-300 transition-colors flex items-center gap-1">
                Apply <FiExternalLink className="w-3 h-3" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      
      <button className="w-full mt-4 py-3 glass rounded-xl text-sm font-semibold text-white hover:bg-white/10 transition-colors border border-white/10">
        View All Matches
      </button>
    </div>
  );
};

export default JobMatch;
