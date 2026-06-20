import { FiFolder, FiClock, FiStar, FiHelpCircle, FiMessageSquare, FiTrendingUp, FiBookmark, FiActivity } from 'react-icons/fi';
import { motion } from 'framer-motion';

const CommunitySidebar = ({ activeCategory, onCategoryChange, activeFilter, onFilterChange }) => {
  const categories = [
    { id: 'All', icon: FiActivity, label: 'All Posts' },
    { id: 'Internships', icon: FiBriefcase, label: 'Internships' },
    { id: 'Hackathons', icon: FiCode, label: 'Hackathons' },
    { id: 'Career Advice', icon: FiTrendingUp, label: 'Career Advice' },
    { id: 'Resume Help', icon: FiFileText, label: 'Resume Help' },
    { id: 'General Discussion', icon: FiMessageSquare, label: 'General' },
  ];

  const filters = [
    { id: 'Latest', icon: FiClock, label: 'Latest' },
    { id: 'Popular', icon: FiStar, label: 'Most Popular' },
    { id: 'Unanswered', icon: FiHelpCircle, label: 'Unanswered' },
  ];

  const personal = [
    { id: 'my-posts', icon: FiUser, label: 'My Posts' },
    { id: 'saved-posts', icon: FiBookmark, label: 'Saved Posts' },
  ];

  const renderNavSection = (title, items, activeVal, onSelect, isInteractive = true) => (
    <div className="mb-6 last:mb-0">
      <h3 className="text-xs font-bold text-dark-400 uppercase tracking-wider mb-3 px-3">{title}</h3>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => isInteractive && onSelect && onSelect(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${
                activeVal === item.id
                  ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20 shadow-sm'
                  : 'text-dark-200 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <item.icon className={`w-4 h-4 ${activeVal === item.id ? 'text-primary-400' : 'text-dark-400'}`} />
              {item.label}
              {activeVal === item.id && (
                <motion.div layoutId="sidebar-active" className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-400" />
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="glass-strong rounded-3xl p-5 border border-white/5 custom-scrollbar overflow-y-auto max-h-[calc(100vh-120px)]">
      {renderNavSection('Categories', categories, activeCategory, onCategoryChange)}
      <hr className="border-white/5 mb-6" />
      {renderNavSection('Filters', filters, activeFilter, onFilterChange)}
      <hr className="border-white/5 mb-6" />
      {renderNavSection('My Activity', personal, null, null, false)}
    </div>
  );
};

import { FiBriefcase, FiCode, FiFileText, FiUser } from 'react-icons/fi';
export default CommunitySidebar;
