import { motion } from 'framer-motion';
import { FiCheckCircle, FiClock, FiAlertCircle, FiMoreHorizontal } from 'react-icons/fi';

const TrackerSection = () => {
  return (
    <section id="tracker" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 text-sm font-medium text-emerald-400 glass rounded-full mb-4">
              Application Tracker
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Organize your applications <br/>
              <span className="gradient-text">like a pro.</span>
            </h2>
            <p className="text-dark-400 text-lg mb-8 leading-relaxed">
              Say goodbye to messy spreadsheets. Our integrated Kanban board helps you track every application from "Saved" to "Offer". Get automated status updates and never miss a follow-up.
            </p>
            
            <ul className="space-y-4 mb-8">
              {[
                'Visual Kanban board interface',
                'Automated status tracking',
                'Interview reminders and notes',
                'Success rate analytics'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-dark-300">
                  <FiCheckCircle className="w-5 h-5 text-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Start Tracking Now
            </motion.button>
          </motion.div>

          {/* Kanban Mockup UI */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-emerald-500/20 rounded-3xl blur-3xl -z-10" />
            
            <div className="glass-strong rounded-3xl p-6 border border-white/10 shadow-2xl">
              <div className="flex gap-4 overflow-hidden">
                
                {/* Column 1: Applied */}
                <div className="flex-1 min-w-[200px] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white bg-blue-500/20 px-3 py-1 rounded-lg">Applied (2)</span>
                    <FiMoreHorizontal className="text-dark-400" />
                  </div>
                  
                  <motion.div whileHover={{ y: -4 }} className="bg-dark-900/80 p-4 rounded-xl border border-white/5 shadow-lg">
                    <h4 className="text-sm font-bold text-white mb-1">Software Intern</h4>
                    <p className="text-xs text-dark-400 mb-3">Google</p>
                    <div className="flex items-center gap-1 text-xs text-yellow-400">
                      <FiClock className="w-3 h-3" /> 2 days ago
                    </div>
                  </motion.div>
                  
                  <motion.div whileHover={{ y: -4 }} className="bg-dark-900/80 p-4 rounded-xl border border-white/5 shadow-lg">
                    <h4 className="text-sm font-bold text-white mb-1">Frontend Dev</h4>
                    <p className="text-xs text-dark-400 mb-3">Stripe</p>
                    <div className="flex items-center gap-1 text-xs text-yellow-400">
                      <FiClock className="w-3 h-3" /> a week ago
                    </div>
                  </motion.div>
                </div>

                {/* Column 2: Interview */}
                <div className="flex-1 min-w-[200px] space-y-4 opacity-75">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white bg-purple-500/20 px-3 py-1 rounded-lg">Interview (1)</span>
                    <FiMoreHorizontal className="text-dark-400" />
                  </div>
                  
                  <motion.div whileHover={{ y: -4 }} className="bg-dark-900/80 p-4 rounded-xl border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                    <h4 className="text-sm font-bold text-white mb-1">React Developer</h4>
                    <p className="text-xs text-dark-400 mb-3">Vercel</p>
                    <div className="flex items-center gap-1 text-xs text-purple-400 bg-purple-400/10 px-2 py-1 rounded-md inline-flex">
                      <FiAlertCircle className="w-3 h-3" /> Tomorrow, 10 AM
                    </div>
                  </motion.div>
                </div>
                
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default TrackerSection;
