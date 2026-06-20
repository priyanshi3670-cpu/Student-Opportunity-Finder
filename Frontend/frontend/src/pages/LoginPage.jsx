import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import LoginForm from '../components/auth/LoginForm';

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-dark-950 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Dynamic Background Geometry */}
      <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-primary-600/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />

      {/* Floating Elements mimicking students/career theme abstractly */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} 
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="hidden lg:block absolute top-[25%] left-[18%] w-24 h-24 bg-gradient-to-br from-blue-400/20 to-primary-500/20 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl"
      />
      
      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }} 
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="hidden lg:block absolute bottom-[25%] right-[18%] w-32 h-32 bg-gradient-to-br from-primary-400/20 to-accent-500/20 backdrop-blur-xl rounded-full border border-white/10 shadow-2xl"
      />

      {/* Main Container */}
      <div className="w-full max-w-md mx-auto z-10">
        
        {/* Navigation / Header */}
        <div className="mb-8 flex items-center justify-between">
          <Link to="/" className="text-dark-400 hover:text-white flex items-center gap-2 transition-colors font-medium">
            <FiArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="flex items-center gap-2 text-white font-bold text-xl tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold shadow-lg shadow-primary-500/25">
              S
            </div>
            StudentOpp
          </div>
        </div>

        {/* Title */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl font-extrabold text-white mb-3 tracking-tight">
            Welcome <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-blue-400">Back</span> 👋
          </h2>
          <p className="text-dark-300 text-lg">
            Login to continue exploring opportunities.
          </p>
        </motion.div>

        {/* The Glass Auth Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-strong rounded-[2rem] p-8 sm:p-10 border border-white/10 shadow-2xl shadow-black/50"
        >
          <LoginForm />
        </motion.div>

      </div>
    </div>
  );
};

export default LoginPage;
