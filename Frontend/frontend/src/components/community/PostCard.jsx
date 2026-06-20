import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiMessageCircle, FiShare2, FiBookmark, FiMoreHorizontal } from 'react-icons/fi';
import CommentSection from './CommentSection';

const PostCard = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(post.comments || []);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleAddComment = (content) => {
    const newComment = {
      author: 'Current User',
      content,
      time: 'Just now',
      likes: 0
    };
    setComments([newComment, ...comments]);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong rounded-3xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-white/10"
    >
      <div className="p-5 sm:p-6 pb-4">
        {/* Post Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-dark-800 border border-white/10 flex items-center justify-center shrink-0">
               {post.avatar ? (
                  <img src={post.avatar} alt={post.author} className="w-full h-full rounded-full object-cover" />
               ) : (
                  <span className="text-sm font-bold text-dark-300">{post.author.substring(0, 2).toUpperCase()}</span>
               )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-white hover:underline cursor-pointer">{post.author}</h4>
                {post.badge && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide bg-gradient-to-r from-primary-600/20 to-accent-600/20 text-primary-300 border border-primary-500/20">
                    {post.badge}
                  </span>
                )}
              </div>
              <p className="text-xs text-dark-400">{post.role} • {post.time}</p>
            </div>
          </div>
          <button className="p-2 text-dark-400 hover:text-white hover:bg-white/5 rounded-full transition-colors">
            <FiMoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Post Content */}
        <div className="mb-4">
          <h3 className="text-lg font-bold text-white mb-2">{post.title}</h3>
          <p className="text-sm text-dark-200 leading-relaxed whitespace-pre-line">
            {post.content}
          </p>
        </div>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map(tag => (
              <span key={tag} className="text-xs font-semibold px-2.5 py-1 bg-white/5 text-dark-300 rounded-md hover:bg-white/10 hover:text-white transition-colors cursor-pointer">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div className="flex items-center gap-1 sm:gap-2">
            <button 
              onClick={handleLike}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-semibold transition-all ${
                isLiked ? 'text-rose-400 bg-rose-500/10' : 'text-dark-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <FiHeart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              <span>{likesCount}</span>
            </button>
            <button 
              onClick={() => setShowComments(!showComments)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-semibold transition-all ${
                showComments ? 'text-primary-400 bg-primary-500/10' : 'text-dark-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <FiMessageCircle className="w-4 h-4" />
              <span>{comments.length}</span>
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-semibold text-dark-300 hover:text-white hover:bg-white/5 transition-colors hidden sm:flex">
              <FiShare2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
          
          <button className="p-2 text-dark-300 hover:text-primary-400 hover:bg-primary-500/10 rounded-xl transition-colors">
            <FiBookmark className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Conditionally Rendered Comment Section */}
      <AnimatePresence>
        {showComments && (
          <CommentSection comments={comments} onAddComment={handleAddComment} />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PostCard;
