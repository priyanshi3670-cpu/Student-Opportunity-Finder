import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiChevronDown, FiBookOpen, FiYoutube, FiFileText, FiTarget, FiClock } from 'react-icons/fi';

const StepCard = ({ step, index, isCompleted, onToggle }) => {
  const [isExpanded, setIsExpanded] = useState(index === 0);

  const getResourceIcon = (type) => {
    switch (type) {
      case 'video': return <FiYoutube className="w-4 h-4 text-rose-400" />;
      case 'course': return <FiBookOpen className="w-4 h-4 text-blue-400" />;
      case 'article': return <FiFileText className="w-4 h-4 text-emerald-400" />;
      default: return <FiFileText className="w-4 h-4 text-dark-400" />;
    }
  };

  return (
    <div className="relative flex">
      {/* Timeline Node Icon */}
      <div className="absolute -left-9 sm:-left-9 w-10 h-10 flex flex-col items-center justify-center shrink-0">
        <motion.div
          animate={{
            backgroundColor: isCompleted ? '#8b5cf6' : '#111827', // violet-500 to dark-900
            borderColor: isCompleted ? '#a78bfa' : '#374151',
          }}
          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 shadow-lg ${isCompleted ? 'shadow-primary-500/30' : ''}`}
        >
          {isCompleted ? (
            <FiCheck className="w-4 h-4 text-white" />
          ) : (
            <span className="text-xs font-bold text-dark-400">{index + 1}</span>
          )}
        </motion.div>
      </div>

      {/* Card Content */}
      <div className="ml-6 flex-1">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`glass-strong border rounded-3xl overflow-hidden transition-all duration-300 ${isCompleted ? 'border-primary-500/30 bg-primary-900/10' : 'border-white/5 hover:border-white/10'}`}
        >
          {/* Header (Clickable) */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full text-left px-5 sm:px-6 py-5 flex items-start gap-4 focus:outline-none"
          >
            <div className="flex-1">
              <h3 className={`text-xl font-bold mb-1 transition-colors ${isCompleted ? 'text-primary-300' : 'text-white'}`}>
                {step.title}
              </h3>
              <div className="flex items-center gap-3 text-sm text-dark-400">
                <span className="flex items-center gap-1"><FiClock className="w-3.5 h-3.5" /> {step.estimatedTime}</span>
              </div>
            </div>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 mt-1"
            >
              <FiChevronDown className="w-4 h-4 text-dark-300" />
            </motion.div>
          </button>

          {/* Expandable Body */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="px-5 sm:px-6 pb-6"
              >
                <p className="text-dark-300 text-sm leading-relaxed mb-6 pt-2 border-t border-white/5">
                  {step.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Resources */}
                  {step.resources && step.resources.length > 0 && (
                     <div className="space-y-3">
                     <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                        <FiBookOpen className="w-4 h-4 text-accent-400" /> Learning Resources
                     </h4>
                     <ul className="space-y-2">
                        {step.resources.map((res, i) => (
                           <li key={i}>
                           <a href={res.url} className="group flex items-center gap-3 p-3 rounded-xl bg-dark-900/50 hover:bg-white/5 border border-white/5 transition-colors">
                              <div className="shrink-0">{getResourceIcon(res.type)}</div>
                              <div className="min-w-0">
                                 <p className="text-sm text-white font-medium truncate group-hover:text-primary-300 transition-colors">{res.title}</p>
                                 <p className="text-xs text-dark-400">{res.provider}</p>
                              </div>
                           </a>
                           </li>
                        ))}
                     </ul>
                     </div>
                  )}

                  {/* Tasks & Skills */}
                  <div className="space-y-6">
                    {step.skills && step.skills.length > 0 && (
                        <div className="space-y-3">
                        <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                           <FiTarget className="w-4 h-4 text-emerald-400" /> Required Skills
                        </h4>
                        <div className="flex flex-wrap gap-2">
                           {step.skills.map(skill => (
                              <span key={skill} className="px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              {skill}
                              </span>
                           ))}
                        </div>
                        </div>
                     )}

                     {step.tasks && step.tasks.length > 0 && (
                        <div className="space-y-3">
                        <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                           <FiCheck className="w-4 h-4 text-primary-400" /> Practice Tasks
                        </h4>
                        <ul className="space-y-2">
                           {step.tasks.map((task, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-dark-300 line-clamp-2">
                                 <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 shrink-0" />
                                 {task.desc}
                              </li>
                           ))}
                        </ul>
                        </div>
                     )}
                  </div>
                </div>

                {/* Mark Complete Button */}
                <div className="mt-8 pt-4 border-t border-white/5 flex justify-end">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggle();
                    }}
                    className={`px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all duration-300 shadow-lg ${
                      isCompleted 
                        ? 'bg-dark-800 text-white border border-white/10 hover:bg-dark-700' 
                        : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-primary-500/25 active:scale-95'
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <FiCheck className="w-4 h-4" /> Completed
                      </>
                    ) : (
                      'Mark as Complete'
                    )}
                  </button>
                </div>

              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default StepCard;
