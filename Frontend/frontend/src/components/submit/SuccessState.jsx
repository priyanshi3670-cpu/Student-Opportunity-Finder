import { motion } from 'framer-motion';
import { FiCheckCircle, FiPlus, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const SuccessState = ({ onReset }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-strong rounded-3xl p-12 py-20 border border-white/5 shadow-2xl text-center relative overflow-hidden"
    >
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/20 blur-[100px] rounded-full pointer-events-none" />

      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
        className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6"
      >
        <FiCheckCircle className="w-10 h-10 text-emerald-400" />
      </motion.div>

      <h2 className="text-3xl font-extrabold text-white mb-4">Opportunity Submitted!</h2>
      
      <p className="text-dark-300 text-lg max-w-md mx-auto mb-10 leading-relaxed">
        Thank you for contributing to the Student Opportunity Platform. Your submission is currently <span className="text-amber-400 font-semibold">pending review</span>. Once approved, it will be visible to thousands of students!
      </p>

      <div className="flex items-center justify-center gap-4">
        <button 
          onClick={onReset}
          className="px-6 py-3 rounded-xl font-bold bg-white/5 text-white hover:bg-white/10 transition-colors border border-white/10 flex items-center gap-2"
        >
          <FiPlus className="w-4 h-4" /> Submit Another
        </button>

        <Link 
          to="/explore"
          className="px-6 py-3 rounded-xl font-bold bg-primary-600 hover:bg-primary-500 text-white transition-colors shadow-lg shadow-primary-600/25 flex items-center gap-2"
        >
          Explore Opps <FiArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
};

export default SuccessState;
