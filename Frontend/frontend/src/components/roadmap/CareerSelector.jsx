import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiClock, FiTrendingUp, FiTarget } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';

const categories = ['All', 'Tech', 'Business', 'Design', 'Finance'];

const CareerSelector = ({ careers, onSelect, onGenerateAI, isGeneratingAI }) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCareers = careers.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || c.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      
      {/* Search & AI Gen Bar */}
      <div className="glass-strong rounded-3xl p-4 sm:p-6 border border-white/5 flex flex-col sm:flex-row gap-4 items-center justify-between shadow-2xl shadow-black/20">
        <div className="relative w-full sm:max-w-md">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
          <input
            type="text"
            placeholder="Search career paths (e.g., AI Engineer)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-dark-900/50 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white placeholder-dark-400 focus:border-primary-500/50 outline-none transition-colors"
          />
        </div>

        <button
          onClick={onGenerateAI}
          disabled={isGeneratingAI}
          className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold rounded-2xl shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isGeneratingAI ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <HiOutlineSparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          )}
          {isGeneratingAI ? 'Generating...' : 'Generate My Roadmap'}
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeCategory === cat 
                ? 'bg-white text-primary-600 shadow-md' 
                : 'glass text-dark-300 hover:text-white hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Career Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {filteredCareers.map((career, index) => (
          <motion.div
            key={career.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -4 }}
            onClick={() => onSelect(career.id)}
            className="group glass-strong rounded-3xl p-6 border border-white/5 hover:border-primary-500/30 cursor-pointer overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/5 group-hover:bg-primary-500/10 blur-3xl rounded-full transition-colors" />

            <div className="flex justify-between items-start mb-4 relative z-10">
               <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 transition-transform">
                  {career.icon}
               </div>
               <span className="text-xs font-bold px-3 py-1 bg-white/5 border border-white/10 rounded-full text-dark-200">
                  {career.category}
               </span>
            </div>

            <div className="relative z-10">
               <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-300 transition-colors">
                  {career.title}
               </h3>
               <p className="text-sm text-dark-300 mb-6 line-clamp-2 leading-relaxed">
                  {career.description}
               </p>

               <div className="flex items-center gap-4 border-t border-white/5 pt-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-dark-300">
                     <FiClock className="w-4 h-4 text-primary-400" />
                     {career.estimatedTime}
                  </div>
                  <div className="w-1 h-1 rounded-full bg-dark-600" />
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-dark-300">
                     <FiTrendingUp className="w-4 h-4 text-accent-400" />
                     {career.difficulty}
                  </div>
               </div>
            </div>
          </motion.div>
        ))}
        {filteredCareers.length === 0 && (
          <div className="col-span-full py-20 text-center glass rounded-3xl border border-white/5">
            <FiTarget className="w-12 h-12 text-dark-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No careers found</h3>
            <p className="text-dark-400">Try adjusting your search or category filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerSelector;
