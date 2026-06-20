import { motion } from 'framer-motion';
import { FiClock, FiCalendar } from 'react-icons/fi';
import { mockOpportunities } from '../../data/mockOpportunities';

const UpcomingDeadlines = ({ opportunities = [] }) => {
  const list = opportunities.length > 0 ? opportunities : mockOpportunities;
  const deadlines = [...list]
    .filter(o => o.deadline)
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 4);

  return (
    <div className="glass-strong rounded-3xl p-6 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/20">
          <FiClock className="w-5 h-5 text-orange-400" />
        </div>
        <h2 className="text-lg font-bold text-white">Upcoming Deadlines</h2>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
        {deadlines.map((opp, index) => {
          const daysLeft = Math.ceil((new Date(opp.deadline) - new Date()) / (1000 * 60 * 60 * 24));
          const isUrgent = daysLeft <= 14;

          return (
            <motion.div
              key={opp.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all cursor-pointer flex items-center justify-between gap-4"
            >
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-white mb-1 truncate group-hover:text-primary-300 transition-colors">
                  {opp.title}
                </h4>
                <div className="flex items-center gap-2 text-xs text-dark-300">
                  <FiCalendar className="w-3 h-3" />
                  {new Date(opp.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
              
              <div className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
                isUrgent 
                  ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                  : 'bg-dark-800 text-dark-200 border border-dark-700'
              }`}>
                {daysLeft} days
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default UpcomingDeadlines;
