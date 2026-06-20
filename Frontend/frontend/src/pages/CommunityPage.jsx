import { useState } from 'react';
import { motion } from 'framer-motion';
import CommunitySidebar from '../components/community/CommunitySidebar';
import TrendingPanel from '../components/community/TrendingPanel';
import CommunityFeed from '../components/community/CommunityFeed';

const CommunityPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeFilter, setActiveFilter] = useState('Latest');

  return (
    <div className="relative min-h-[calc(100vh-80px)] isolate pb-20">
      {/* Background styling - Dark abstract gradient */}
      <div className="fixed inset-0 bg-dark-950 -z-20" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-900/20 via-dark-950 to-dark-950 -z-20" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent-900/10 via-transparent to-transparent -z-20" />

      {/* Page Header elements */}
      <div className="pt-8 sm:pt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Student <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Community 💬</span>
          </h1>
          <p className="text-dark-300 text-lg max-w-2xl">
            Connect, collaborate, and grow with students like you. Ask questions, share experiences, and find teammates.
          </p>
        </motion.div>

        {/* The 3-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          
          {/* Left Sidebar (lg: 25%) */}
          <div className="hidden lg:block lg:col-span-1 sticky top-24">
             <CommunitySidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} activeFilter={activeFilter} onFilterChange={setActiveFilter} />
          </div>

          {/* Center Feed (lg: 50%) */}
          <div className="lg:col-span-2 space-y-6">
             {/* Mobile Filter Toggles (Visible only on small screens) */}
             <div className="lg:hidden glass rounded-xl p-4 flex gap-2 overflow-x-auto custom-scrollbar">
                {['All', 'Internships', 'Hackathons', 'Q&A'].map(cat => (
                   <button 
                     key={cat} onClick={() => setActiveCategory(cat)}
                     className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${activeCategory === cat ? 'bg-white text-primary-600' : 'bg-white/5 text-dark-200 hover:bg-white/10'}`}
                   >
                     {cat}
                   </button>
                ))}
             </div>

             {/* Main Feed Container */}
             <CommunityFeed activeCategory={activeCategory} activeFilter={activeFilter} />
          </div>

          {/* Right Sidebar (lg: 25%) */}
          <div className="hidden lg:block lg:col-span-1 sticky top-24 space-y-6">
            <TrendingPanel />
          </div>

        </div>
      </div>
    </div>
  );
};

export default CommunityPage;
