import { FiTrendingUp, FiHash, FiArrowRight } from 'react-icons/fi';
import { motion } from 'framer-motion';

const BlogSidebar = () => {
  const trendingArticles = [
    { id: 101, title: 'How to Ace the Amazon Leadership Principles Interview', readTime: '6 min read' },
    { id: 102, title: 'Top 5 Open Source Projects for Beginners', readTime: '4 min read' },
    { id: 103, title: 'Why Your Resume Isn\'t Passing the ATS', readTime: '5 min read' }
  ];

  const popularTags = [
    'React', 'Node.js', 'System Design', 'Behavioral', 'FAANG', 'Product Management', 'Data Science', 'Startups'
  ];

  return (
    <div className="space-y-6">
      
      {/* Trending Articles */}
      <div className="glass-strong rounded-3xl p-5 sm:p-6 border border-white/5">
        <h3 className="text-sm font-bold text-white mb-5 flex items-center gap-2">
          <FiTrendingUp className="w-4 h-4 text-primary-400" />
          Trending Now
        </h3>
        
        <div className="space-y-4">
          {trendingArticles.map((article, i) => (
            <motion.div 
              key={article.id}
              whileHover={{ x: 4 }}
              className="group cursor-pointer border-l-2 border-transparent hover:border-primary-500 pl-3 transition-all"
            >
              <h4 className="text-sm font-semibold text-dark-100 group-hover:text-white mb-1 transition-colors leading-snug">
                {article.title}
              </h4>
              <p className="text-xs text-dark-400">{article.readTime}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Popular Tags */}
      <div className="glass-strong rounded-3xl p-5 sm:p-6 border border-white/5 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent-500/10 blur-3xl rounded-full pointer-events-none" />
        
        <h3 className="text-sm font-bold text-white mb-5 flex items-center gap-2 relative z-10">
          <FiHash className="w-4 h-4 text-accent-400" />
          Popular Tags
        </h3>
        
        <div className="flex flex-wrap gap-2 relative z-10">
          {popularTags.map(tag => (
            <span 
              key={tag} 
              className="px-3 py-1.5 bg-dark-900/50 border border-white/5 rounded-lg text-xs font-semibold text-dark-300 hover:text-white hover:bg-white/10 hover:border-white/10 cursor-pointer transition-all"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Newsletter Signup form */}
      <div className="glass-strong border border-primary-500/20 bg-primary-900/10 rounded-3xl p-5 sm:p-6 text-center">
         <h3 className="text-lg font-bold text-white mb-2">Weekly Career Tips</h3>
         <p className="text-xs text-dark-300 mb-4">Get the best internship strategies and resume tips delivered straight to your inbox.</p>
         <div className="flex flex-col gap-2">
            <input type="email" placeholder="Your email address" className="w-full bg-dark-950 border border-white/10 rounded-xl px-4 py-2 text-white text-sm outline-none focus:border-primary-500" />
            <button className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold text-sm py-2 rounded-xl transition-colors">
               Subscribe
            </button>
         </div>
      </div>

    </div>
  );
};

export default BlogSidebar;
