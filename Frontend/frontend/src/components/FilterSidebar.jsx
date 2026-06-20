import { FiSearch, FiFilter, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ['Internship', 'Scholarship', 'Hackathon', 'Job', 'Competition', 'Fellowship', 'Research'];
const locations = ['Remote', 'India', 'USA', 'Europe', 'Global'];
const skillsList = ['AI', 'ML', 'Web Dev', 'Marketing', 'Finance', 'Python', 'Design', 'Data Science', 'Business', 'React', 'Blockchain'];
const deadlines = ['All', 'This Week', 'This Month', 'Next 3 Months'];
const stipends = ['Paid', 'Unpaid', '$5k+', 'Fully Funded', 'Grants Available'];
const experienceLevels = ['Entry Level', 'Intermediate', 'Student', 'Undergraduate', 'All Levels'];

const FilterSidebar = ({ 
  filters, 
  setFilters, 
  isMobileOpen, 
  setIsMobileOpen 
}) => {
  const handleFilterChange = (type, value) => {
    setFilters(prev => {
      if (['category', 'location', 'skills', 'stipend', 'experienceLevel'].includes(type)) {
        const currentList = prev[type] || [];
        const isSelected = currentList.includes(value);
        return {
          ...prev,
          [type]: isSelected 
            ? currentList.filter(item => item !== value)
            : [...currentList, value]
        };
      }
      return { ...prev, [type]: value };
    });
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: [],
      location: [],
      skills: [],
      stipend: [],
      experienceLevel: [],
      deadline: 'All',
      sort: 'Latest'
    });
  };

  const hasActiveFilters = filters.category?.length > 0 || 
                           filters.location?.length > 0 || 
                           filters.skills?.length > 0 || 
                           filters.stipend?.length > 0 ||
                           filters.experienceLevel?.length > 0 ||
                           filters.deadline !== 'All' || 
                           filters.search !== '';

  const SidebarContent = () => (
    <div className="h-full flex flex-col space-y-6 overflow-y-auto pr-2 custom-scrollbar">
      {/* Header & Clear */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <FiFilter className="w-5 h-5 text-primary-400" />
          Filters
        </h3>
        {hasActiveFilters && (
          <button 
            onClick={clearFilters}
            className="text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
        <input
          type="text"
          placeholder="Keyword, skill, or org..."
          value={filters.search}
          onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-dark-500 outline-none focus:border-primary-500/50 transition-colors"
        />
      </div>

      {/* Categories */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-dark-300 uppercase tracking-wider">Opportunity Type</h4>
        <div className="space-y-2">
          {categories.map(cat => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${filters.category.includes(cat) ? 'bg-primary-500 border-primary-500' : 'border-dark-500 group-hover:border-dark-400'}`}>
                {filters.category.includes(cat) && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 bg-white rounded-sm" />}
              </div>
              <span className="text-sm text-dark-200 group-hover:text-white transition-colors">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Locations */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-dark-300 uppercase tracking-wider">Location</h4>
        <div className="space-y-2">
          {locations.map(loc => (
            <label key={loc} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${filters.location.includes(loc) ? 'bg-primary-500 border-primary-500' : 'border-dark-500 group-hover:border-dark-400'}`}>
                {filters.location.includes(loc) && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 bg-white rounded-sm" />}
              </div>
              <span className="text-sm text-dark-200 group-hover:text-white transition-colors">{loc}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-dark-300 uppercase tracking-wider">Skills</h4>
        <div className="flex flex-wrap gap-2">
          {skillsList.map(skill => (
            <button
              key={skill}
              onClick={() => handleFilterChange('skills', skill)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                filters.skills.includes(skill)
                  ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-white/5 text-dark-300 hover:bg-white/10 hover:text-white border border-white/5'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>

      {/* Deadline */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-dark-300 uppercase tracking-wider">Deadline</h4>
        <div className="space-y-2">
          {deadlines.map(deadline => (
            <label key={deadline} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${filters.deadline === deadline ? 'border-primary-500' : 'border-dark-500 group-hover:border-dark-400'}`}>
                {filters.deadline === deadline && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 bg-primary-500 rounded-full" />}
              </div>
              <span className="text-sm text-dark-200 group-hover:text-white transition-colors">{deadline}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Stipend */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-dark-300 uppercase tracking-wider">Stipend / Salary</h4>
        <div className="space-y-2">
          {stipends.map(st => (
            <label key={st} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${filters.stipend?.includes(st) ? 'bg-primary-500 border-primary-500' : 'border-dark-500 group-hover:border-dark-400'}`}>
                {filters.stipend?.includes(st) && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 bg-white rounded-sm" />}
              </div>
              <span className="text-sm text-dark-200 group-hover:text-white transition-colors">{st}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Experience Level */}
      <div className="space-y-3 pb-8">
        <h4 className="text-sm font-semibold text-dark-300 uppercase tracking-wider">Experience Level</h4>
        <div className="space-y-2">
          {experienceLevels.map(lvl => (
            <label key={lvl} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${filters.experienceLevel?.includes(lvl) ? 'bg-primary-500 border-primary-500' : 'border-dark-500 group-hover:border-dark-400'}`}>
                {filters.experienceLevel?.includes(lvl) && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 bg-white rounded-sm" />}
              </div>
              <span className="text-sm text-dark-200 group-hover:text-white transition-colors">{lvl}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-28 glass-strong rounded-2xl p-6 h-[calc(100vh-8rem)]">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-dark-950/80 backdrop-blur-sm"
            onClick={() => setIsMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 left-0 w-80 h-full bg-dark-900 border-r border-white/10 p-6 flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-lg font-bold text-white">Filters</span>
                <button onClick={() => setIsMobileOpen(false)} className="p-2 glass rounded-full text-dark-300 hover:text-white">
                  <FiX className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <SidebarContent />
              </div>
              <div className="pt-6 mt-auto">
                <button 
                  onClick={() => setIsMobileOpen(false)}
                  className="w-full btn-primary"
                >
                  Show Results
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FilterSidebar;
