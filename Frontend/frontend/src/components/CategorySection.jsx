import { motion } from 'framer-motion';
import { 
  HiOutlineBriefcase, 
  HiOutlineAcademicCap, 
  HiOutlineCode, 
  HiOutlineLightningBolt, 
  HiOutlineBeaker, 
  HiOutlineStar 
} from 'react-icons/hi';

const categories = [
  {
    icon: HiOutlineBriefcase,
    title: 'Internships',
    description: 'Find industry internships at top companies to get real-world work experience.',
    color: 'from-blue-500 to-cyan-500',
    shadowColor: 'shadow-blue-500/20',
    count: '2,500+',
  },
  {
    icon: HiOutlineAcademicCap,
    title: 'Scholarships',
    description: 'Explore merit-based and need-based scholarships for your education.',
    color: 'from-emerald-500 to-teal-500',
    shadowColor: 'shadow-emerald-500/20',
    count: '1,800+',
  },
  {
    icon: HiOutlineCode,
    title: 'Hackathons',
    description: 'Compete in coding challenges and hackathons to showcase your skills.',
    color: 'from-purple-500 to-pink-500',
    shadowColor: 'shadow-purple-500/20',
    count: '1,200+',
  },
  {
    icon: HiOutlineLightningBolt,
    title: 'Competitions',
    description: 'Participate in academic and professional competitions across domains.',
    color: 'from-amber-500 to-orange-500',
    shadowColor: 'shadow-amber-500/20',
    count: '900+',
  },
  {
    icon: HiOutlineBeaker,
    title: 'Research Programs',
    description: 'Join cutting-edge research programs at prestigious universities.',
    color: 'from-rose-500 to-red-500',
    shadowColor: 'shadow-rose-500/20',
    count: '750+',
  },
  {
    icon: HiOutlineStar,
    title: 'Fellowships',
    description: 'Gain leadership fellowships and mentorship-driven growth experiences.',
    color: 'from-indigo-500 to-violet-500',
    shadowColor: 'shadow-indigo-500/20',
    count: '600+',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const CategorySection = () => {
  return (
    <section id="categories" className="relative py-24 sm:py-32">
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
            Browse Categories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Explore <span className="gradient-text">Opportunity Categories</span>
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            Find the perfect opportunity that matches your interests, skills, and career goals.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((category) => (
            <motion.a
              key={category.title}
              href="#featured"
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`group relative glass rounded-2xl p-8 cursor-pointer transition-all duration-500 hover:${category.shadowColor} hover:shadow-2xl`}
            >
              {/* Gradient line top */}
              <div className={`absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r ${category.color} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-5 shadow-lg ${category.shadowColor} group-hover:scale-110 transition-transform duration-300`}>
                <category.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:gradient-text transition-all duration-300">
                {category.title}
              </h3>
              <p className="text-dark-400 text-sm leading-relaxed mb-4">
                {category.description}
              </p>

              {/* Count badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-dark-500 bg-white/5 px-3 py-1 rounded-full">
                  {category.count} opportunities
                </span>
                <span className="text-primary-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Explore →
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CategorySection;
