import { motion } from 'framer-motion';
import { FiClock, FiArrowRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const FeaturedBlog = () => {
  const navigate = useNavigate();
  // Mock featured data
  const featured = {
    id: '100',
    title: 'The Ultimate Guide to Landing Your First Tech Internship in 2026',
    description: 'A comprehensive breakdown of the strategies, resume tweaks, and interview preparations that top students are using to secure roles at FAANG and beyond.',
    author: 'Elena Rodriguez',
    role: 'Senior Editor',
    date: 'Oct 24, 2026',
    readTime: '8 min read',
    tags: ['Internships', 'Career Coaching'],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative w-full rounded-3xl overflow-hidden group cursor-pointer border border-white/5 shadow-2xl"
      onClick={() => navigate(`/blogs/${featured.id}`)}
    >
      {/* Background Image & Gradient Overlay */}
      <div className="absolute inset-0 bg-dark-900">
        <img 
          src={featured.image} 
          alt="Featured" 
          className="w-full h-full object-cover opacity-40 group-hover:scale-105 group-hover:opacity-50 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/90 via-dark-950/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative p-6 sm:p-10 lg:p-14 flex flex-col justify-end min-h-[400px] lg:min-h-[500px]">
        {/* Top Badge */}
        <div className="mb-4">
          <span className="px-3 py-1 bg-gradient-to-r from-primary-600 to-accent-600 text-white text-xs font-bold rounded-lg shadow-lg flex w-max items-center gap-2">
            🔥 Featured Story
          </span>
        </div>

        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap gap-2 mb-2">
            {featured.tags.map(tag => (
              <span key={tag} className="text-xs font-semibold px-2.5 py-1 glass rounded-md text-primary-300 border border-primary-500/20">
                {tag}
              </span>
            ))}
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight group-hover:text-primary-300 transition-colors">
            {featured.title}
          </h2>
          
          <p className="text-dark-200 text-base sm:text-lg max-w-2xl line-clamp-2 md:line-clamp-none">
            {featured.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-4 border-t border-white/10 mt-4">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-dark-800 border border-white/10 flex items-center justify-center overflow-hidden">
                  <span className="text-sm font-bold text-dark-300">ER</span>
               </div>
               <div>
                 <p className="text-sm font-bold text-white">{featured.author}</p>
                 <p className="text-xs text-dark-400">{featured.date}</p>
               </div>
             </div>
             
             <div className="hidden sm:block w-px h-8 bg-white/10" />

             <div className="flex items-center gap-2 text-sm font-medium text-dark-300">
                <FiClock className="w-4 h-4" />
                {featured.readTime}
             </div>

             <div className="ml-auto">
                <button className="flex items-center gap-2 text-primary-400 hover:text-white text-sm font-bold transition-colors group-hover:translate-x-1">
                  Read Article <FiArrowRight className="w-4 h-4" />
                </button>
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FeaturedBlog;
