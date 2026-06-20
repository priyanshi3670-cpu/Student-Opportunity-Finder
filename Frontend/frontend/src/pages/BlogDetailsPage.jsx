import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiClock, FiCalendar, FiShare2, FiHeart, FiBookmark } from 'react-icons/fi';
import CommentSection from '../components/community/CommentSection'; // Reusing from previous feature!
import api from '../services/api';

const BlogDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/blogs/${id}`);
        setBlog(response.data);
      } catch (err) {
        console.error("Error fetching blog details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  if (loading) {
    return (
      <div className="relative min-h-[calc(100vh-80px)] isolate flex items-center justify-center">
        <div className="fixed inset-0 bg-dark-950 -z-20" />
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-900/10 via-dark-950 to-dark-950 -z-20" />
        <div className="text-center py-20 text-dark-400">Loading resource details...</div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="relative min-h-[calc(100vh-80px)] isolate flex flex-col items-center justify-center gap-4">
        <div className="fixed inset-0 bg-dark-950 -z-20" />
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-900/10 via-dark-950 to-dark-950 -z-20" />
        <div className="text-center text-dark-400">Resource not found or failed to load.</div>
        <button 
          onClick={() => navigate('/blogs')}
          className="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white font-semibold rounded-xl transition-colors"
        >
          Back to Blogs
        </button>
      </div>
    );
  }

  const category = blog.category || 'Career';
  const dateStr = new Date(blog.created_at || blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const wordCount = blog.content ? blog.content.split(/\s+/).length : 0;
  const readTimeVal = Math.max(1, Math.ceil(wordCount / 200));
  const authorName = blog.author ? blog.author.name : 'Admin';
  const authorBio = blog.author && blog.author.bio ? blog.author.bio : 'Expert Career Advisor • Resource Team';

  return (
    <div className="relative min-h-[calc(100vh-80px)] isolate pb-20">
      <div className="fixed inset-0 bg-dark-950 -z-20" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-900/10 via-dark-950 to-dark-950 -z-20" />
      
      {/* Header Sticky Action Bar */}
      <div className="sticky top-0 z-30 bg-dark-950/80 backdrop-blur-md border-b border-white/5 h-16 flex items-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 w-full flex justify-between items-center">
          <button 
            onClick={() => navigate('/blogs')}
            className="flex items-center gap-2 text-sm font-semibold text-dark-300 hover:text-white transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" /> Back to Blogs
          </button>
          
          <div className="flex items-center gap-2 sm:gap-4 text-dark-300">
            <button className="p-2 hover:text-rose-400 hover:bg-rose-500/10 rounded-full transition-colors"><FiHeart className="w-4 h-4" /></button>
            <button className="p-2 hover:text-primary-400 hover:bg-primary-500/10 rounded-full transition-colors"><FiShare2 className="w-4 h-4" /></button>
            <button className="p-2 hover:text-accent-400 hover:bg-accent-500/10 rounded-full transition-colors"><FiBookmark className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto pt-8">
         {/* Article Hero */}
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="mb-10 text-center"
         >
            <div className="flex items-center justify-center gap-2 mb-6">
               <span className="text-xs font-bold px-3 py-1 bg-white/5 rounded-lg text-primary-400 border border-white/10 uppercase tracking-wide">
                  {category}
               </span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
               {blog.title}
            </h1>
            <div className="flex items-center justify-center gap-4 text-sm font-medium text-dark-400">
               <span className="flex items-center gap-1.5"><FiCalendar className="w-4 h-4" /> {dateStr}</span>
               <span className="flex items-center gap-1.5"><FiClock className="w-4 h-4" /> {readTimeVal} min read</span>
            </div>
         </motion.div>

         {/* Hero Image */}
         <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="w-full h-64 sm:h-96 rounded-3xl overflow-hidden mb-12 shadow-2xl border border-white/5"
         >
            <img src={blog.image_url || "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop"} alt="Hero" className="w-full h-full object-cover" />
         </motion.div>

         {/* Rich Text Body */}
         <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="prose prose-invert prose-lg max-w-none text-dark-200 whitespace-pre-wrap leading-relaxed mb-12"
         >
            {blog.content}
         </motion.div>

         {/* Article Footer & Author */}
         <div className="flex items-center gap-4 py-8 border-y border-white/10 mb-12">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shrink-0">
               <span className="text-xl font-bold text-white">{authorName.substring(0, 2).toUpperCase()}</span>
            </div>
            <div>
               <h3 className="text-lg font-bold text-white">Written by {authorName}</h3>
               <p className="text-sm text-dark-300">{authorBio}</p>
            </div>
         </div>

         {/* Comments Integration */}
         <div className="glass-strong rounded-3xl border border-white/5 overflow-hidden">
            <div className="p-6 border-b border-white/5 flex items-center gap-2">
               <h3 className="text-lg font-bold text-white">Discussion</h3>
            </div>
            <CommentSection 
               comments={[
                  { author: 'Jane Developer', time: '2 hours ago', content: 'Super helpful article, thanks for sharing!', likes: 5 },
                  { author: 'Mike Ross', time: '1 day ago', content: 'Will definitely apply these formatting tips.', likes: 2 }
               ]} 
               onAddComment={() => {}} 
            />
         </div>
      </div>

    </div>
  );
};

export default BlogDetailsPage;
