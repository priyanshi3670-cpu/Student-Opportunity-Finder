import { motion } from 'framer-motion';
import { FiUsers, FiMessageCircle, FiAward } from 'react-icons/fi';

const CommunitySection = () => {
  return (
    <section id="community" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900/20 via-dark-950 to-dark-950 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium text-pink-400 glass rounded-full mb-4">
            <FiUsers className="w-4 h-4" /> Global Network
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Join a thriving <span className="gradient-text">Student Community</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Connect with peers, find hackathon teammates, and get guidance from industry mentors who have been where you are.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: FiMessageCircle,
              title: 'Student Discussions',
              desc: 'Ask questions, share interview experiences, and discuss the latest opportunities.',
              color: 'from-pink-500 to-rose-500'
            },
            {
              icon: FiUsers,
              title: 'Find Teammates',
              desc: 'Looking for a co-founder or a hackathon team? Connect with students who complement your skills.',
              color: 'from-blue-500 to-cyan-500'
            },
            {
              icon: FiAward,
              title: 'Mentor Guidance',
              desc: 'Book 1-on-1 sessions with alumni and professionals to review your resume and practice interviews.',
              color: 'from-amber-500 to-orange-500'
            }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass p-8 rounded-3xl hover:bg-white/5 transition-colors text-left group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6`}>
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{item.title}</h3>
              <p className="text-dark-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
