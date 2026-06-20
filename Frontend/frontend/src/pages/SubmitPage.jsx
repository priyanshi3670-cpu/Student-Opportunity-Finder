import { motion } from 'framer-motion';
import SubmitForm from '../components/submit/SubmitForm';

const SubmitPage = () => {
  return (
    <div className="min-h-screen bg-dark-950 px-4 py-12 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-violet-600/20 blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="px-4 py-1.5 rounded-full bg-primary-500/10 text-primary-400 font-bold text-sm tracking-wide border border-primary-500/20 inline-block mb-4">
            CONTRIBUTOR PORTAL
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Submit an <span className="gradient-text">Opportunity</span>
          </h1>
          <p className="text-dark-300 text-lg max-w-2xl mx-auto">
            Help students discover valuable internships, scholarships, and events by sharing them with our global community.
          </p>
        </motion.div>

        <SubmitForm />
        
      </div>
    </div>
  );
};

export default SubmitPage;
