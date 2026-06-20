import { motion } from 'framer-motion';
import { FiTrendingUp, FiAward, FiUserPlus } from 'react-icons/fi';

const TrendingPanel = () => {
  const trendingTopics = [
    { title: '#GoogleSWE2026', posts: 342, trend: '+12%' },
    { title: '#ReactVsNextJS', posts: 215, trend: '+5%' },
    { title: '#HackMIT_Teammates', posts: 180, trend: '+45%' },
    { title: '#ResumeReview', posts: 120, trend: 'flat' }
  ];

  const topContributors = [
    { name: 'Alex Johnson', role: 'SWE Intern @ Meta', points: 15420, avatar: 'AL' },
    { name: 'Priya Sharma', role: 'Data Sci @ Amazon', points: 12100, avatar: 'PS' },
    { name: 'David Lee', role: 'CS Junior', points: 9850, avatar: 'DL' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Trending Topics Widget */}
      <div className="glass-strong rounded-3xl p-5 border border-white/5 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-24 h-24 bg-primary-500/10 blur-3xl rounded-full pointer-events-none" />
        
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <FiTrendingUp className="w-4 h-4 text-primary-400" />
          Trending Topics
        </h3>
        
        <ul className="space-y-3">
          {trendingTopics.map((topic, i) => (
            <motion.li 
              key={i}
              whileHover={{ x: 4 }}
              className="group cursor-pointer"
            >
              <div className="text-sm font-semibold text-dark-100 group-hover:text-primary-300 transition-colors">
                {topic.title}
              </div>
              <div className="flex items-center gap-2 text-xs text-dark-400 mt-0.5">
                <span>{topic.posts} posts</span>
                {topic.trend.startsWith('+') && (
                  <span className="text-emerald-400">{topic.trend}</span>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Leaderboard Widget */}
      <div className="glass-strong rounded-3xl p-5 border border-white/5 relative overflow-hidden">
         <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent-500/10 blur-3xl rounded-full pointer-events-none" />
         
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <FiAward className="w-4 h-4 text-accent-400" />
          Top Contributors
        </h3>

        <div className="space-y-4">
          {topContributors.map((user, i) => (
            <div key={user.name} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-600/20 to-accent-600/20 border border-white/10 flex items-center justify-center shrink-0">
                <span className="text-xs font-bold text-white">{user.avatar}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                <p className="text-xs text-dark-400 truncate">{user.role}</p>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-md">
                   {user.points.toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full mt-5 py-2 glass rounded-xl text-xs font-bold text-dark-200 hover:text-white transition-colors border border-white/5">
          View Leaderboard
        </button>
      </div>

    </div>
  );
};

export default TrendingPanel;
