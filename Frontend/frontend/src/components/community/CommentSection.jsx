import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CommentSection = ({ comments = [], onAddComment }) => {
  const [newComment, setNewComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    onAddComment(newComment);
    setNewComment('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="border-t border-white/5 bg-dark-900/30"
    >
      <div className="p-4 sm:p-5">
        
        {/* Add Comment Input */}
        <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 shrink-0 border border-white/10 flex items-center justify-center">
            <span className="text-white font-bold text-xs">ME</span>
          </div>
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="flex-1 bg-dark-950/50 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-dark-500 focus:border-primary-500/50 outline-none text-sm transition-colors"
            />
            <button
              type="submit"
              disabled={!newComment.trim()}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Reply
            </button>
          </div>
        </form>

        {/* Comments List */}
        <div className="space-y-4">
          {comments.map((comment, i) => (
            <div key={i} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-dark-800 shrink-0 border border-white/5 flex items-center justify-center overflow-hidden">
                <span className="text-xs font-bold text-dark-300">{comment.author.substring(0, 2).toUpperCase()}</span>
              </div>
              <div className="flex-1">
                <div className="bg-dark-950/50 border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-white">{comment.author}</span>
                    <span className="text-xs text-dark-400">{comment.time}</span>
                  </div>
                  <p className="text-sm text-dark-200 leading-relaxed">{comment.content}</p>
                </div>
                <div className="flex items-center gap-4 mt-1.5 ml-1 text-xs font-medium text-dark-400">
                  <button className="hover:text-primary-400 transition-colors">Like</button>
                  <button className="hover:text-white transition-colors">Reply</button>
                  {comment.likes > 0 && (
                    <span className="flex items-center gap-1 text-primary-500 border-l border-white/10 pl-4">
                      {comment.likes} Likes
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {comments.length === 0 && (
            <p className="text-center text-xs text-dark-500 italic pb-2">No comments yet. Be the first to start the discussion!</p>
          )}
        </div>

      </div>
    </motion.div>
  );
};

export default CommentSection;
