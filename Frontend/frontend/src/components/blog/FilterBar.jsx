import { FiSearch, FiX } from 'react-icons/fi';

const FilterBar = ({ activeCategory, onCategoryChange, searchQuery, onSearchChange }) => {
  const categories = [
    'All',
    'Resume Tips',
    'Interview Prep',
    'Career Guidance',
    'Skill Development',
    'Internships',
    'Productivity'
  ];

  return (
    <div className="glass-strong rounded-2xl p-4 border border-white/5 flex flex-col md:flex-row gap-4 items-center justify-between z-10 sticky top-20">
      
      {/* Scrollable Categories List */}
      <div className="flex-1 w-full overflow-x-auto custom-scrollbar pb-2 md:pb-0 hide-scrollbar-on-mobile flex items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
              activeCategory === cat
                ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg shadow-primary-500/20'
                : 'glass text-dark-300 hover:text-white hover:bg-white/10 border border-white/5'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search Input */}
      <div className="w-full md:w-auto shrink-0 relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <FiSearch className="h-4 w-4 text-dark-400" />
        </div>
        <input
          type="text"
          placeholder="Search articles..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full md:w-64 bg-dark-900/50 border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-white placeholder-dark-500 focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/50 outline-none text-sm transition-all"
        />
        {searchQuery && (
          <button 
            onClick={() => onSearchChange('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-dark-400 hover:text-white transition-colors"
          >
            <FiX className="h-4 w-4" />
          </button>
        )}
      </div>

    </div>
  );
};

export default FilterBar;
