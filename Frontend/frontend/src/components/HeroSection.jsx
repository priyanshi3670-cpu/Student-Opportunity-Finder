import { motion } from 'framer-motion';
import { FiSearch, FiMapPin, FiCode, FiCalendar, FiArrowRight } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-hero-gradient" />
      
      {/* Animated orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 right-1/3 w-64 h-64 bg-pink-500/8 rounded-full blur-3xl"
        />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8"
          >
            <HiOutlineSparkles className="w-4 h-4 text-accent-400" />
            <span className="text-sm font-medium text-dark-200">
              Trusted by 50,000+ students worldwide
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-6"
          >
            <span className="text-white">Discover, </span>
            <span className="gradient-text">Track</span>
            <span className="text-white">, and Achieve Your </span>
            <br className="hidden sm:block" />
            <span className="gradient-text">Dream Opportunities</span>
            <span className="text-white"> 🚀</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg sm:text-xl text-dark-400 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Find internships, scholarships, hackathons, and career opportunities — powered by AI and personalized for you.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-4xl mx-auto mb-8"
          >
            <div className="glass-strong rounded-2xl p-3 sm:p-4">
              {/* Main search input */}
              <div className="flex items-center gap-3 mb-3">
                <FiSearch className="w-5 h-5 text-dark-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search for internships, scholarships, hackathons..."
                  className="w-full bg-transparent text-white placeholder-dark-500 text-base outline-none"
                />
                <button className="hidden sm:flex btn-primary whitespace-nowrap !px-6 !py-2.5 !text-sm">
                  Search
                </button>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <select className="bg-white/5 text-dark-300 text-sm rounded-xl px-3 py-2.5 border border-white/5 outline-none focus:border-primary-500/50 transition-colors cursor-pointer">
                  <option value="">Opportunity Type</option>
                  <option value="internship">Internship</option>
                  <option value="scholarship">Scholarship</option>
                  <option value="hackathon">Hackathon</option>
                  <option value="competition">Competition</option>
                  <option value="research">Research</option>
                  <option value="fellowship">Fellowship</option>
                </select>
                <select className="bg-white/5 text-dark-300 text-sm rounded-xl px-3 py-2.5 border border-white/5 outline-none focus:border-primary-500/50 transition-colors cursor-pointer">
                  <option value="">Location</option>
                  <option value="remote">Remote</option>
                  <option value="india">India</option>
                  <option value="usa">USA</option>
                  <option value="europe">Europe</option>
                  <option value="global">Global</option>
                </select>
                <select className="bg-white/5 text-dark-300 text-sm rounded-xl px-3 py-2.5 border border-white/5 outline-none focus:border-primary-500/50 transition-colors cursor-pointer">
                  <option value="">Skills</option>
                  <option value="programming">Programming</option>
                  <option value="design">Design</option>
                  <option value="marketing">Marketing</option>
                  <option value="business">Business</option>
                  <option value="data-science">Data Science</option>
                  <option value="ai-ml">AI / ML</option>
                </select>
                <select className="bg-white/5 text-dark-300 text-sm rounded-xl px-3 py-2.5 border border-white/5 outline-none focus:border-primary-500/50 transition-colors cursor-pointer">
                  <option value="">Deadline</option>
                  <option value="this-week">This Week</option>
                  <option value="this-month">This Month</option>
                  <option value="next-3-months">Next 3 Months</option>
                  <option value="no-deadline">No Deadline</option>
                </select>
              </div>

              {/* Mobile search button */}
              <button className="sm:hidden w-full btn-primary mt-3 !text-sm">
                Search Opportunities
              </button>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              href="#categories"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center gap-2"
            >
              Explore Opportunities
              <FiArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary flex items-center gap-2"
            >
              Get Started Free
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 mt-16 max-w-3xl mx-auto"
          >
            {[
              { number: '10K+', label: 'Opportunities' },
              { number: '50K+', label: 'Students' },
              { number: '500+', label: 'Organizations' },
              { number: '95%', label: 'Satisfaction' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.number}</div>
                <div className="text-sm text-dark-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent" />
    </section>
  );
};

export default HeroSection;
