import { motion } from 'framer-motion';
import { FiMapPin, FiClock, FiBookmark, FiArrowUpRight, FiBriefcase, FiAlertCircle } from 'react-icons/fi';

const SavedOpportunityCard = ({ item, onRemove }) => {
  // Determine if deadline is urgent/expired for visual tagging
  const isExpired = item.daysLeft < 0;
  const isUrgent = item.daysLeft >= 0 && item.daysLeft <= 3;

  const deadlineColor = isExpired 
    ? 'text-rose-400 bg-rose-500/10 border-rose-500/20' 
    : isUrgent 
      ? 'text-amber-400 bg-amber-500/10 border-amber-500/20'
      : 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';

  const deadlineText = isExpired 
    ? 'Expired' 
    : isUrgent 
      ? `${item.daysLeft} Days Left` 
      : `${item.daysLeft} Days Left`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      whileHover={{ y: -4 }}
      className="glass group rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-primary-500/50 transition-all duration-300 relative flex flex-col h-full bg-dark-900/50"
    >
      {/* Category & Bookmark Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-dark-200">
            {item.category}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${deadlineColor}`}>
            {isExpired || isUrgent ? <FiAlertCircle className="w-3 h-3" /> : <FiClock className="w-3 h-3" />}
            {deadlineText}
          </span>
        </div>
        
        {/* Bookmark Toggle (Remove) */}
        <button 
          onClick={() => onRemove(item.id)}
          className="p-2 -mr-2 -mt-2 text-primary-400 hover:text-rose-400 transition-colors drop-shadow-[0_0_8px_currentColor]"
          title="Remove from Saved"
        >
          <FiBookmark className="w-5 h-5 fill-current" />
        </button>
      </div>

      {/* Main Content */}
      <div className="mb-4 flex-1">
        <h3 className="text-xl font-bold text-white mb-2 leading-snug group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary-400 group-hover:to-blue-400 transition-all">
          {item.title}
        </h3>
        
        <div className="space-y-2 text-sm text-dark-300">
          <div className="flex items-center gap-2">
            <FiBriefcase className="w-4 h-4 text-dark-400 shrink-0" />
            <span className="font-medium text-dark-200">{item.organization}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiMapPin className="w-4 h-4 text-dark-400 shrink-0" />
            <span>{item.location}</span>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {item.tags.slice(0, 3).map((tag, idx) => (
          <span key={idx} className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-dark-800 border border-white/5 text-dark-300">
            {tag}
          </span>
        ))}
        {item.tags.length > 3 && (
          <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-dark-800 border border-white/5 text-dark-400">
            +{item.tags.length - 3}
          </span>
        )}
      </div>

      {/* Footer Actions */}
      <div className="flex gap-3 mt-auto">
        <button 
          className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all flex items-center justify-center gap-2"
        >
          View Details
        </button>
        <button 
          disabled={isExpired}
          className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-primary-600 to-blue-600 hover:from-primary-500 hover:to-blue-500 shadow-lg shadow-primary-500/25 transition-all flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
        >
          Apply Now <FiArrowUpRight className="w-4 h-4" />
        </button>
      </div>

    </motion.div>
  );
};

export default SavedOpportunityCard;
