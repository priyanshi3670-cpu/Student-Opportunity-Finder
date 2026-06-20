import { FiSearch, FiFilter, FiList } from 'react-icons/fi';

const SavedFilterPanel = ({ 
  searchQuery, 
  setSearchQuery, 
  categoryFilter, 
  setCategoryFilter, 
  sortOrder, 
  setSortOrder 
}) => {

  const selectClass = "bg-dark-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-dark-200 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 appearance-none cursor-pointer hover:border-white/20 transition-colors";

  return (
    <div className="flex flex-col md:flex-row gap-4 w-full">
      
      {/* Search Input */}
      <div className="relative flex-1">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
        <input 
          type="text" 
          placeholder="Search saved opportunities by title or company..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-dark-900 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-sm text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
        />
      </div>

      {/* Filters Group */}
      <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
        
        {/* Category Dropdown */}
        <div className="relative min-w-[140px]">
          <FiFilter className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-4 h-4" />
          <select 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className={`${selectClass} pl-10 w-full`}
          >
            <option value="All">All Categories</option>
            <option value="Internship">Internships</option>
            <option value="Scholarship">Scholarships</option>
            <option value="Hackathon">Hackathons</option>
            <option value="Full-Time">Full-Time</option>
          </select>
        </div>

        {/* Sort Dropdown */}
        <div className="relative min-w-[150px]">
          <FiList className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400 w-4 h-4" />
          <select 
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className={`${selectClass} pl-10 w-full`}
          >
            <option value="latest">Latest Saved</option>
            <option value="nearest">Deadline: Nearest</option>
            <option value="alphabetical">A-Z</option>
          </select>
        </div>

      </div>
    </div>
  );
};

export default SavedFilterPanel;
