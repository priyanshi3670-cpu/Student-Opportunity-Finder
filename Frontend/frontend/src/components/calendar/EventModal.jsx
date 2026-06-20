import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCalendar, FiMapPin, FiBriefcase, FiBookmark } from 'react-icons/fi';

const EventModal = ({ event, isOpen, onClose }) => {
  if (!isOpen || !event) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg glass-strong border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/5 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 text-xs font-bold border border-primary-500/20">
                  {event.category}
                </span>
                {event.matchPercent && (
                  <span className="text-xs font-bold text-emerald-400">
                    {event.matchPercent}% Match
                  </span>
                )}
              </div>
              <h2 className="text-xl font-bold text-white leading-tight">
                {event.title}
              </h2>
              <p className="text-dark-300 font-medium mt-1">
                {event.organization}
              </p>
            </div>
            
            <button 
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-dark-300 hover:text-white transition-colors"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6">
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 text-dark-200">
                <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400">
                  <FiCalendar className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-dark-400">Deadline</p>
                  <p className="text-sm font-semibold">{new Date(event.deadline).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-dark-200">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                  <FiMapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-dark-400">Location</p>
                  <p className="text-sm font-semibold">{event.location}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                <FiBriefcase className="w-4 h-4 text-dark-400" /> Description
              </h3>
              <p className="text-sm text-dark-300 leading-relaxed">
                {event.description}
              </p>
            </div>

            {event.skills && event.skills.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-white mb-2">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {event.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-white/5 border border-white/5 rounded-lg text-xs font-medium text-dark-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-6 bg-dark-900/50 border-t border-white/5 flex gap-4">
            <button className="flex-1 btn-primary py-2.5">
              Apply Now
            </button>
            <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold bg-white/5 text-white hover:bg-white/10 transition-colors border border-white/5">
              <FiBookmark className="w-4 h-4" /> Save
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default EventModal;
