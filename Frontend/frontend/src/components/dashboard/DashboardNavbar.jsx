import { FiSearch, FiBell, FiMenu } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

const DashboardNavbar = ({ onOpenSidebar }) => {
  const { user } = useAuth();
  const name = user ? user.name : 'Student';
  const roleStr = user ? (user.role.charAt(0).toUpperCase() + user.role.slice(1)) : 'Student';
  const initials = name.substring(0, 2).toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 lg:px-8 h-20 bg-dark-950/80 backdrop-blur-xl border-b border-white/5">
      
      {/* Left side: Mobile menu & Search */}
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={onOpenSidebar}
          className="lg:hidden p-2 rounded-xl glass text-dark-200 hover:text-white transition-colors"
        >
          <FiMenu className="w-6 h-6" />
        </button>

        <div className="hidden sm:flex items-center relative w-full max-w-md">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
          <input 
            type="text" 
            placeholder="Search opportunities, applications..." 
            className="w-full bg-white/5 border border-white/5 rounded-2xl py-2.5 pl-11 pr-4 text-sm text-white placeholder-dark-500 focus:outline-none focus:border-primary-500/50 focus:bg-white/10 transition-all"
          />
        </div>
      </div>

      {/* Right side: Actions & Profile */}
      <div className="flex items-center gap-4 sm:gap-6">
        
        {/* Notifications */}
        <button className="relative p-2.5 rounded-full hover:bg-white/5 text-dark-300 hover:text-white transition-colors">
          <FiBell className="w-5 h-5" />
          {/* Unread badge */}
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500 border-2 border-dark-950" />
        </button>

        <div className="w-px h-8 bg-white/10 hidden sm:block" />

        {/* User Profile */}
        <button className="flex items-center gap-3 group" onClick={() => window.location.href = '/dashboard/profile'}>
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white leading-tight group-hover:text-primary-300 transition-colors">
              {name}
            </p>
            <p className="text-xs text-dark-400 font-medium">{roleStr}</p>
          </div>
          <div className="relative w-10 h-10 rounded-full border border-white/10 overflow-hidden bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg">
            <span className="text-sm font-bold text-white">{initials}</span>
          </div>
        </button>
      </div>
      
    </header>
  );
};

export default DashboardNavbar;
