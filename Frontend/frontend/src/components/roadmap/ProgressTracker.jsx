import { motion } from 'framer-motion';
import { FiArrowLeft, FiShare2, FiDownload, FiCheckCircle } from 'react-icons/fi';

const ProgressTracker = ({ career, completedSteps, onBack }) => {
  const totalSteps = career.steps.length;
  const progressPercent = totalSteps === 0 ? 0 : Math.round((completedSteps.length / totalSteps) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong rounded-3xl p-4 sm:p-6 mb-8 border border-white/5 sticky top-24 z-30 shadow-2xl shadow-black/20"
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left: Back & Title */}
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <button
            onClick={onBack}
            className="p-2 glass rounded-xl text-dark-300 hover:text-white transition-colors border border-white/5 shrink-0"
          >
            <FiArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-white truncate">{career.title}</h2>
            <p className="text-xs text-dark-400">Estimated: {career.estimatedTime}</p>
          </div>
        </div>

        {/* Center: Progress Bar */}
        <div className="flex-1 w-full max-w-lg px-4 hidden md:block">
          <div className="flex justify-between text-xs font-semibold mb-1.5">
            <span className="text-dark-300">Overall Progress</span>
            <span className="text-primary-400">{progressPercent}%</span>
          </div>
          <div className="w-full h-2.5 bg-dark-900 rounded-full overflow-hidden border border-white/5 shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
           <div className="md:hidden flex items-center gap-1.5 text-xs font-bold text-primary-400 mr-2 bg-primary-500/10 px-2 py-1 rounded-md">
              <FiCheckCircle className="w-3.5 h-3.5" />
              {progressPercent}%
           </div>

          <button className="px-4 py-2 glass rounded-xl text-sm font-semibold text-white hover:bg-white/10 transition-colors border border-white/10 flex items-center gap-2">
            <FiShare2 className="w-4 h-4" /> Share
          </button>
          <button className="px-4 py-2 bg-white/10 text-white text-sm font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/10 flex items-center gap-2">
            <FiDownload className="w-4 h-4" /> PDF
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProgressTracker;
