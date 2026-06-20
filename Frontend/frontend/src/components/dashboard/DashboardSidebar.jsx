import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiHome, 
  FiCompass, 
  FiMap, 
  FiCalendar, 
  FiBookmark, 
  FiUser, 
  FiLogOut 
} from 'react-icons/fi';

import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const menuItems = [
  { icon: FiHome, label: 'Dashboard', path: '/dashboard' },
  { icon: FiCompass, label: 'Explore Opportunities', path: '/explore' },
  { icon: FiMap, label: 'Application Tracker', path: '/dashboard/tracker' },
  { icon: FiCalendar, label: 'Calendar', path: '/dashboard/calendar' },
  { icon: FiBookmark, label: 'Saved Opportunities', path: '/dashboard/saved' },
  { icon: FiUser, label: 'Profile', path: '/dashboard/profile' },
];

const DashboardSidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full py-6">
      {/* Logo Area */}
      <div className="px-6 mb-10 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
            <FiCompass className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-white tracking-tight">
            Student<span className="gradient-text">Opp</span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 flex flex-col gap-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || (location.pathname === '/' && item.path === '/dashboard');
          return (
            <Link
              key={item.label}
              to={item.path}
              onClick={() => setIsOpen && setIsOpen(false)}
              className={`relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 group ${
                isActive 
                  ? 'text-white glass-strong border-white/10' 
                  : 'text-dark-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-primary-400' : 'text-dark-400 group-hover:text-primary-400'}`} />
              {item.label}
              {isActive && (
                <motion.div 
                  layoutId="active-indicator"
                  className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-gradient-to-b from-primary-500 to-accent-500 rounded-r-full" 
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-4 mt-auto">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-dark-300 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-300 group"
        >
          <FiLogOut className="w-5 h-5 text-dark-400 group-hover:text-rose-400" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed left-0 top-0 bottom-0 w-72 bg-dark-950/80 backdrop-blur-2xl border-r border-white/5 z-40">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-dark-950/80 backdrop-blur-sm z-50 lg:hidden"
          onClick={() => setIsOpen(false)}
        >
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className="absolute left-0 top-0 bottom-0 w-72 bg-dark-900 border-r border-white/5 shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <SidebarContent />
          </motion.aside>
        </motion.div>
      )}
    </>
  );
};

export default DashboardSidebar;
