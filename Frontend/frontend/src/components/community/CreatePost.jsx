import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiImage, FiLink, FiSmile, FiSend, FiX } from 'react-icons/fi';

const CreatePost = ({ onPost }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    
    onPost({
      title,
      content,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
    });

    setTitle('');
    setContent('');
    setTags('');
    setIsExpanded(false);
  };

  return (
    <div className="glass-strong rounded-3xl p-5 border border-white/5 mb-6 transition-all duration-300 focus-within:border-primary-500/30 focus-within:shadow-lg focus-within:shadow-primary-500/10">
      <div className="flex gap-4">
        {/* Current User Avatar */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 shrink-0 border border-white/10 flex items-center justify-center">
          <span className="text-white font-bold text-sm">ME</span>
        </div>

        <div className="flex-1">
          {!isExpanded ? (
            <div 
              onClick={() => setIsExpanded(true)}
              className="w-full bg-dark-900/50 hover:bg-white/5 border border-white/5 rounded-2xl px-4 py-2.5 text-dark-400 text-sm cursor-text transition-colors flex items-center h-10"
            >
              Ask a question, share a project, or start a discussion...
            </div>
          ) : (
            <AnimatePresence>
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="flex justify-between items-center mb-2">
                   <h3 className="text-sm font-bold text-white">Create Post</h3>
                   <button 
                     type="button" 
                     onClick={() => setIsExpanded(false)}
                     className="p-1.5 text-dark-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                   >
                     <FiX className="w-4 h-4" />
                   </button>
                </div>
                <input
                  type="text"
                  placeholder="Post Title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-dark-900/50 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-dark-400 focus:border-primary-500/50 outline-none text-sm font-semibold transition-colors"
                  autoFocus
                />
                
                <textarea
                  placeholder="What's on your mind?"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows="4"
                  className="w-full bg-dark-900/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-dark-400 focus:border-primary-500/50 outline-none text-sm resize-none custom-scrollbar transition-colors"
                />

                <input
                  type="text"
                  placeholder="Add tags separated by commas (e.g. Internships, React, Review)"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full bg-dark-900/50 border border-transparent border-b-white/10 rounded-none px-2 py-2 text-dark-200 focus:text-white placeholder-dark-500 focus:border-b-primary-500/50 outline-none text-xs transition-colors"
                />

                <div className="flex items-center justify-between pt-2">
                  <div className="flex gap-2">
                    <button type="button" className="p-2 text-dark-400 hover:text-primary-400 hover:bg-primary-500/10 rounded-lg transition-colors">
                      <FiImage className="w-4 h-4" />
                    </button>
                    <button type="button" className="p-2 text-dark-400 hover:text-primary-400 hover:bg-primary-500/10 rounded-lg transition-colors">
                      <FiLink className="w-4 h-4" />
                    </button>
                    <button type="button" className="p-2 text-dark-400 hover:text-primary-400 hover:bg-primary-500/10 rounded-lg transition-colors">
                      <FiSmile className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={!title.trim() || !content.trim()}
                    className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                  >
                    Post <FiSend className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.form>
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
