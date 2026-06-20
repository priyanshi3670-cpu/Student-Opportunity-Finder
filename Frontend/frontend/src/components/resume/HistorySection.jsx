import { motion } from 'framer-motion';
import { FiFile, FiMoreVertical, FiDownload, FiTrash2 } from 'react-icons/fi';

const HistorySection = ({ history = [] }) => {

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Analysis History</h3>
        <button className="text-sm font-semibold text-primary-400 hover:text-primary-300 transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {history.map((doc, index) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group flex items-center justify-between p-4 bg-dark-900/40 hover:bg-dark-900/80 border border-white/5 hover:border-white/10 rounded-2xl transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <FiFile className="w-5 h-5 text-dark-300 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white mb-0.5">{doc.name}</h4>
                <div className="flex items-center gap-2 text-xs text-dark-400">
                  <span>{doc.date}</span>
                  <span>•</span>
                  <span className={`${doc.score >= 80 ? 'text-emerald-400' : doc.score >= 60 ? 'text-amber-400' : 'text-rose-400'} font-bold`}>
                    Score: {doc.score}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2 text-dark-400 hover:text-primary-400 hover:bg-white/5 rounded-lg transition-colors">
                <FiDownload className="w-4 h-4" />
              </button>
              <button className="p-2 text-dark-400 hover:text-rose-400 hover:bg-white/5 rounded-lg transition-colors">
                <FiTrash2 className="w-4 h-4" />
              </button>
              <button className="p-2 text-dark-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                <FiMoreVertical className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HistorySection;
