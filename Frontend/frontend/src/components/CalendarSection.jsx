import { motion } from 'framer-motion';
import { FiCalendar, FiBell, FiCheckCircle } from 'react-icons/fi';

const CalendarSection = () => {
  return (
    <section id="calendar-showcase" className="relative py-24 sm:py-32 bg-dark-900 border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row-reverse gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium text-purple-400 glass rounded-full mb-4">
              <FiCalendar className="w-4 h-4" /> Smart Calendar
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Never miss a <span className="gradient-text">deadline</span> again.
            </h2>
            <p className="text-dark-400 text-lg mb-8 leading-relaxed">
              Sync all your saved opportunities directly into your personal dashboard calendar. Get email and push notifications before deadlines approach.
            </p>
            
            <ul className="space-y-4">
              {[
                { icon: FiCalendar, text: 'Customized calendar view' },
                { icon: FiBell, text: 'Automated deadline reminders' },
                { icon: FiCheckCircle, text: 'One-click application syncing' }
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-dark-300">
                  <item.icon className="w-5 h-5 text-purple-500" />
                  {item.text}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Calendar UI Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 relative w-full max-w-lg"
          >
            <div className="absolute inset-0 bg-purple-500/20 rounded-3xl blur-3xl -z-10" />
            <div className="glass-strong rounded-3xl p-2 border border-white/10 shadow-2xl">
              <div className="bg-dark-950 rounded-2xl p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-white font-bold text-lg">April 2026</h3>
                  <div className="flex gap-2">
                    <button className="w-8 h-8 rounded-full glass flex items-center justify-center text-dark-300">&lt;</button>
                    <button className="w-8 h-8 rounded-full glass flex items-center justify-center text-dark-300">&gt;</button>
                  </div>
                </div>
                
                {/* Mockup upcoming list */}
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center bg-white/5 rounded-xl px-3 py-2 min-w-[60px]">
                      <span className="text-xs text-dark-400">Apr</span>
                      <span className="text-lg font-bold text-white">15</span>
                    </div>
                    <div className="glass flex-1 p-3 rounded-xl border border-blue-500/30 border-l-4 border-l-blue-500">
                      <h4 className="text-sm font-semibold text-white">Google Internship App</h4>
                      <p className="text-xs text-dark-400">Due at 11:59 PM</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center bg-white/5 rounded-xl px-3 py-2 min-w-[60px]">
                      <span className="text-xs text-dark-400">Apr</span>
                      <span className="text-lg font-bold text-white">22</span>
                    </div>
                    <div className="glass flex-1 p-3 rounded-xl border border-emerald-500/30 border-l-4 border-l-emerald-500">
                      <h4 className="text-sm font-semibold text-white">OpenAI Hackathon</h4>
                      <p className="text-xs text-dark-400">Starts at 9:00 AM</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="flex flex-col items-center bg-white/5 rounded-xl px-3 py-2 min-w-[60px]">
                      <span className="text-xs text-dark-400">May</span>
                      <span className="text-lg font-bold text-white">01</span>
                    </div>
                    <div className="glass flex-1 p-3 rounded-xl border border-rose-500/30 border-l-4 border-l-rose-500">
                      <h4 className="text-sm font-semibold text-white">MIT Fellowship</h4>
                      <p className="text-xs text-dark-400">Recommendation letters due</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default CalendarSection;
