import { motion } from 'framer-motion';
import { FiFileText, FiEdit3, FiTerminal, FiPlus } from 'react-icons/fi';

const Suggestions = ({ suggestions }) => {
  const getIcon = (type) => {
    switch(type) {
      case 'format': return <FiFileText className="w-4 h-4 text-purple-400" />;
      case 'content': return <FiEdit3 className="w-4 h-4 text-blue-400" />;
      case 'ats': return <FiTerminal className="w-4 h-4 text-emerald-400" />;
      default: return <FiPlus className="w-4 h-4 text-accent-400" />;
    }
  };

  return (
    <div className="glass-strong rounded-3xl p-6 sm:p-8 h-full border border-white/5">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">AI Action Plan</h3>
        <span className="text-xs font-semibold px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full">
          {suggestions.length} Tips
        </span>
      </div>

      <div className="space-y-4">
        {suggestions.map((suggestion, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group p-4 bg-dark-900/50 hover:bg-white/5 border border-white/5 rounded-2xl transition-all duration-300"
          >
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                {getIcon(suggestion.type)}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-1 group-hover:text-primary-300 transition-colors">
                  {suggestion.title}
                </h4>
                <p className="text-sm text-dark-300 leading-relaxed mb-3">
                  {suggestion.description}
                </p>
                {suggestion.action && (
                  <button className="text-xs font-semibold text-primary-400 bg-primary-500/10 hover:bg-primary-500/20 px-3 py-1.5 rounded-lg transition-colors">
                    {suggestion.action}
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Suggestions;
