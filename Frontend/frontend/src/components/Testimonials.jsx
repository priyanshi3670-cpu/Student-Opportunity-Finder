import { motion } from 'framer-motion';
import { HiStar } from 'react-icons/hi';

const testimonials = [
  {
    name: 'Arjun Patel',
    university: 'IIT Bombay',
    opportunity: 'Google STEP Internship',
    quote: 'This platform completely changed how I find opportunities. I landed my dream internship at Google within 2 months of signing up!',
    rating: 5,
    avatar: 'AP',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Sarah Chen',
    university: 'Stanford University',
    opportunity: 'Rhodes Scholarship',
    quote: 'The personalized recommendations were spot-on. I discovered the Rhodes Scholarship through this platform and successfully applied.',
    rating: 5,
    avatar: 'SC',
    color: 'from-purple-500 to-pink-500',
  },
  {
    name: 'David Kim',
    university: 'MIT',
    opportunity: 'MIT CSAIL Research Fellow',
    quote: 'The application tracker and deadline reminders ensured I never missed an important date. Such a lifesaver for busy students!',
    rating: 5,
    avatar: 'DK',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    name: 'Priya Sharma',
    university: 'Delhi University',
    opportunity: 'Microsoft Imagine Cup Winner',
    quote: 'Found the Microsoft Imagine Cup competition here. Won 1st place and got a full-time job offer! This platform is a game-changer.',
    rating: 5,
    avatar: 'PS',
    color: 'from-amber-500 to-orange-500',
  },
  {
    name: 'James Wilson',
    university: 'Oxford University',
    opportunity: 'UN Youth Fellowship',
    quote: 'The skill gap analyzer helped me identify exactly what I needed to improve. Now I\'m a UN Youth Fellow. Incredibly grateful!',
    rating: 5,
    avatar: 'JW',
    color: 'from-rose-500 to-red-500',
  },
  {
    name: 'Maria Garcia',
    university: 'UC Berkeley',
    opportunity: 'NASA Research Internship',
    quote: 'Browsing categories made it so easy to discover research programs I didn\'t even know existed. Ended up at NASA! Unbelievable.',
    rating: 4,
    avatar: 'MG',
    color: 'from-indigo-500 to-violet-500',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Testimonials = () => {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-medium text-primary-400 glass rounded-full mb-4">
            Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Students <span className="gradient-text">Love Us</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Hear from students who transformed their careers using our platform.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="group glass rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
            >
              {/* Subtle glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

              {/* Stars */}
              <div className="relative flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <HiStar
                    key={i}
                    className={`w-4 h-4 ${i < testimonial.rating ? 'text-amber-400' : 'text-dark-600'}`}
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="relative text-dark-300 text-sm leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="relative flex items-center gap-3">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white text-sm font-bold shadow-lg`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{testimonial.name}</h4>
                  <p className="text-xs text-dark-400">{testimonial.university}</p>
                  <p className={`text-xs font-medium bg-gradient-to-r ${testimonial.color} bg-clip-text text-transparent`}>
                    {testimonial.opportunity}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
