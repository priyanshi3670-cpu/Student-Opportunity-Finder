import { motion } from 'framer-motion';
import { FiTrendingUp, FiCheckCircle, FiLayout, FiSearch } from 'react-icons/fi';

const ScoreCard = ({ scoreData }) => {
  const { overall, formatting, skills, experience, keywords } = scoreData;

  const getScoreColor = (value) => {
    if (value >= 80) return 'text-emerald-400';
    if (value >= 60) return 'text-amber-400';
    return 'text-rose-400';
  };

  const getScoreBg = (value) => {
    if (value >= 80) return 'bg-emerald-500';
    if (value >= 60) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  const bars = [
    { label: 'Formatting & ATS', value: formatting, icon: FiLayout },
    { label: 'Skills Relevance', value: skills, icon: FiTarget },
    { label: 'Experience Quality', value: experience, icon: FiTrendingUp },
    { label: 'Keywords Match', value: keywords, icon: FiSearch },
  ];

  return (
    <div className="glass-strong rounded-3xl p-6 sm:p-8 h-full border border-white/5 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/10 blur-3xl rounded-full" />
      
      <h3 className="text-xl font-bold text-white mb-6">Resume Score 🔥</h3>
      
      {/* Radial Score (Simulated with CSS) */}
      <div className="flex flex-col items-center justify-center mb-8">
        <div className="relative w-40 h-40 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r="70"
              stroke="currentColor"
              strokeWidth="10"
              fill="transparent"
              className="text-dark-800"
            />
            <motion.circle
              cx="80"
              cy="80"
              r="70"
              stroke="currentColor"
              strokeWidth="10"
              fill="transparent"
              strokeDasharray={440}
              initial={{ strokeDashoffset: 440 }}
              animate={{ strokeDashoffset: 440 - (440 * overall) / 100 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className={`${getScoreColor(overall)}`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-5xl font-extrabold ${getScoreColor(overall)}`}>
              {overall}
            </span>
            <span className="text-sm font-medium text-dark-400">/ 100</span>
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-dark-300 font-medium">
          {overall >= 80 ? 'Excellent resume! Ready to apply.' : overall >= 60 ? 'Good start, but needs improvement.' : 'Needs a major rewrite for ATS.'}
        </p>
      </div>

      {/* Breakdown Bars */}
      <div className="space-y-4">
        {bars.map((bar, index) => (
          <div key={bar.label}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-dark-200 flex items-center gap-2">
                <bar.icon className="w-4 h-4 text-dark-400" />
                {bar.label}
              </span>
              <span className="font-bold text-white">{bar.value}%</span>
            </div>
            <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${bar.value}%` }}
                transition={{ duration: 1, delay: 0.5 + Math.random() * 0.5 }}
                className={`h-full rounded-full ${getScoreBg(bar.value)}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

import { FiTarget } from 'react-icons/fi';
export default ScoreCard;
