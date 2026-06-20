import { useState } from 'react';
import { motion } from 'framer-motion';
import FeaturedBlog from '../components/blog/FeaturedBlog';
import FilterBar from '../components/blog/FilterBar';
import BlogList from '../components/blog/BlogList';
import BlogSidebar from '../components/blog/BlogSidebar';

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="relative min-h-[calc(100vh-80px)] isolate pb-20">
      {/* Background styling - Dark abstract gradient */}
      <div className="fixed inset-0 bg-dark-950 -z-20" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-900/20 via-dark-950 to-dark-950 -z-20" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent-900/10 via-transparent to-transparent -z-20" />

      {/* Page Header */}
      <div className="pt-8 sm:pt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Career Resources & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Blog 📚</span>
          </h1>
          <p className="text-dark-300 text-lg max-w-2xl">
            Learn, grow, and stay ahead with expert tips on careers, internships, and skill development.
          </p>
        </motion.div>

        {/* Featured Section */}
        <FeaturedBlog />

        {/* Filters & Search */}
        <FilterBar activeCategory={activeCategory} onCategoryChange={setActiveCategory} searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        {/* Main Grid: Left List (lg: ~75%), Right Sidebar (lg: ~25%) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">
           
           {/* Center Blog Feed */}
           <div className="w-full">
              <BlogList activeCategory={activeCategory} searchQuery={searchQuery} />
           </div>

           {/* Right Sidebar */}
           <div className="hidden lg:block sticky top-24 space-y-8">
              <BlogSidebar />
           </div>

        </div>

      </div>
    </div>
  );
};

export default BlogPage;
