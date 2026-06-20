import { motion } from 'framer-motion';
import { FiTrendingUp, FiEye, FiTarget } from 'react-icons/fi';

const CircularProgress = ({ value, size = 120, strokeWidth = 8 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="stroke-white/10 fill-none"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="stroke-primary-500 fill-none"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center text-center mt-1">
        <span className="text-3xl font-bold bg-gradient-to-r from-white to-dark-200 bg-clip-text text-transparent">
          {value}%
        </span>
      </div>
    </div>
  );
};

const InsightsPanel = ({ user }) => {
  const completeness = user?.completeness || 85;

  return (
    <div className="glass rounded-[2rem] p-6 sm:p-8 space-y-8 sticky top-6">
      
      {/* Profile Completeness */}
      <div className="flex flex-col items-center text-center">
        <h2 className="text-lg font-bold text-white mb-6">Profile Strength</h2>
        <div className="relative">
          <CircularProgress value={completeness} />
          {/* Glow effect under the circle */}
          <div className="absolute inset-0 bg-primary-500/20 blur-xl rounded-full -z-10" />
        </div>
        <p className="text-sm text-dark-300 mt-4 leading-relaxed">
          Your profile is <strong className="text-white">{completeness}%</strong> complete. Add a cover letter to reach 100%.
        </p>
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Analytics */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-dark-200 uppercase tracking-wider mb-2">Analytics</h3>
        
        <div className="flex items-center justify-between p-3 rounded-xl bg-dark-800/50 border border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <FiEye className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-dark-200">Search Appearances</span>
          </div>
          <span className="text-white font-bold">124</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-dark-800/50 border border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <FiTrendingUp className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium text-dark-200">Recruiter Views</span>
          </div>
          <span className="text-white font-bold">18</span>
        </div>
      </div>

      {/* Recommended Path */}
      <div className="p-4 rounded-xl bg-gradient-to-br from-primary-900/40 to-dark-900 border border-primary-500/20 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <FiTarget className="w-16 h-16 text-primary-400 transform translate-x-4 -translate-y-4" />
        </div>
        <div className="relative z-10">
          <h4 className="text-xs font-bold text-primary-400 uppercase tracking-wider mb-1">AI Recommendation</h4>
          <p className="text-sm font-medium text-white mb-1">Full-Stack Engineer</p>
          <p className="text-xs text-dark-300">Based on your Next.js and React background.</p>
        </div>
      </div>

    </div>
  );
};

export default InsightsPanel;
