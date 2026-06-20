import { motion } from 'framer-motion';
import { FiClock, FiBookmark } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="glass-strong rounded-3xl overflow-hidden border border-white/5 shadow-lg group cursor-pointer flex flex-col h-full"
      onClick={() => navigate(`/blogs/${blog.id}`)}
    >
      {/* Blog Image */}
      <div className="relative h-48 sm:h-56 overflow-hidden bg-dark-900 shrink-0">
        <img 
          src={blog.image} 
          alt={blog.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
           {blog.tags.slice(0, 1).map(tag => (
             <span key={tag} className="text-[10px] font-bold px-2 py-1 bg-dark-950/80 backdrop-blur-md rounded-md text-white border border-white/10 uppercase tracking-wide">
               {tag}
             </span>
           ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors line-clamp-2">
          {blog.title}
        </h3>
        
        <p className="text-sm text-dark-300 line-clamp-3 mb-6 flex-1">
          {blog.description}
        </p>

        {/* Footer Actions */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
           <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-dark-800 border border-white/10 flex items-center justify-center shrink-0">
                <span className="text-xs font-bold text-dark-300">{blog.author.substring(0, 2).toUpperCase()}</span>
             </div>
             <div>
               <p className="text-xs font-bold text-white">{blog.author}</p>
               <div className="flex items-center gap-1.5 text-[10px] text-dark-400 mt-0.5">
                  <span>{blog.date}</span>
                  <span className="w-1 h-1 rounded-full bg-dark-500" />
                  <FiClock className="w-3 h-3" /> {blog.readTime}
               </div>
             </div>
           </div>
           
           <button 
             onClick={(e) => { e.stopPropagation(); /* handle save logic */ }}
             className="p-2 text-dark-400 hover:text-accent-400 hover:bg-accent-500/10 rounded-full transition-colors"
           >
             <FiBookmark className="w-4 h-4" />
           </button>
        </div>
      </div>
    </motion.div>
  );
};

export default BlogCard;
