import { motion } from 'framer-motion';

const StatsCard = ({ title, value, icon: Icon, colorClass, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4 }}
      className="glass-strong rounded-2xl p-6 relative overflow-hidden group"
    >
      {/* Background glow effect based on colorClass */}
      <div className={`absolute -right-8 -top-8 w-32 h-32 opacity-10 rounded-full blur-2xl transition-all duration-500 group-hover:opacity-20 ${colorClass}`} />
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${colorClass.replace('bg-', 'text-').replace('to-', 'text-').split(' ')[0]}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-dark-300 mb-1">{title}</p>
          <h4 className="text-3xl font-bold text-white tracking-tight">
            {/* Simple counting animation via Framer Motion could go here, but static value is fine for mock */}
            {value}
          </h4>
        </div>
      </div>
      
      {/* Decorative gradient line */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${colorClass}`} />
    </motion.div>
  );
};

export default StatsCard;
