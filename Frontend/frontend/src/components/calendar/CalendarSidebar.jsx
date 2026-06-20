import { FiPlus, FiFilter, FiCheckCircle } from 'react-icons/fi';
import UpcomingDeadlines from '../dashboard/UpcomingDeadlines';

const CalendarSidebar = ({ onAddEvent, filters, setFilters }) => {
  const categories = ['Internship', 'Scholarship', 'Hackathon', 'Fellowship'];

  const toggleFilter = (category) => {
    if (filters.includes(category)) {
      setFilters(filters.filter(c => c !== category));
    } else {
      setFilters([...filters, category]);
    }
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Action Card */}
      <div className="glass-strong rounded-3xl p-6 border border-white/5 shadow-xl">
        <button 
          onClick={onAddEvent}
          className="w-full btn-primary py-3 flex items-center justify-center gap-2"
        >
          <FiPlus className="w-5 h-5" /> Add Custom Deadline
        </button>
      </div>

      {/* Filters Card */}
      <div className="glass-strong rounded-3xl p-6 border border-white/5 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <FiFilter className="w-5 h-5 text-dark-300" />
          <h3 className="text-lg font-bold text-white">Filters</h3>
        </div>
        
        <div className="space-y-3">
          {categories.map(category => {
            const isActive = filters.includes(category);
            return (
              <button
                key={category}
                onClick={() => toggleFilter(category)}
                className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                  isActive 
                    ? 'bg-white/10 border-white/20 text-white' 
                    : 'bg-dark-900 border-white/5 text-dark-400 hover:border-white/10 hover:text-dark-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Color dot to match calendar events */}
                  <span className={`w-3 h-3 rounded-full ${
                    category === 'Internship' ? 'bg-blue-500' :
                    category === 'Scholarship' ? 'bg-emerald-500' :
                    category === 'Hackathon' ? 'bg-violet-500' :
                    'bg-amber-500'
                  }`} />
                  <span className="text-sm font-medium">{category}</span>
                </div>
                {isActive && <FiCheckCircle className="w-4 h-4 text-primary-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Reusing UpcomingDeadlines component but limiting height */}
      <div className="flex-1 min-h-[300px]">
        <UpcomingDeadlines />
      </div>
      
    </div>
  );
};

export default CalendarSidebar;
