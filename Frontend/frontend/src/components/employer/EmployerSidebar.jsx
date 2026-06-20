import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiGrid, FiPlusCircle, FiList, FiTrendingUp, FiSettings, FiLogOut, FiUsers } from 'react-icons/fi';

const EmployerSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Dashboard', path: '/employer', icon: FiGrid },
    { name: 'Post Opportunity', path: '/employer/post', icon: FiPlusCircle },
    { name: 'Manage Opportunities', path: '/employer/manage', icon: FiList },
    { name: 'Applicants', path: '/employer/applicants', icon: FiUsers },
    { name: 'Analytics', path: '/employer/analytics', icon: FiTrendingUp },
    { name: 'Profile', path: '/employer/profile', icon: FiSettings },
  ];

  return (
    <div className="w-64 h-full bg-dark-950/50 backdrop-blur-xl border-r border-white/5 flex flex-col pt-20 lg:pt-24 z-10 relative">
      <div className="px-6 mb-8">
        <h2 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
          Employer Portal
        </h2>
        <p className="text-xs font-semibold text-dark-400 mt-1 uppercase tracking-wider">TechNova Solutions</p>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          // Exact match for dashboard, inclusive match for sub-routes
          const isActive = item.path === '/employer' 
             ? location.pathname === '/employer'
             : location.pathname.startsWith(item.path);

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl transition-all relative ${
                isActive 
                  ? 'text-white' 
                  : 'text-dark-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {isActive && (
                <motion.div 
                   layoutId="employerActiveTab" 
                   className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-accent-500/10 border border-primary-500/20 rounded-xl max-w-full -z-10" 
                />
              )}
              <item.icon className={`w-5 h-5 ${isActive ? 'text-primary-400' : ''}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-white/5">
        <button 
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all"
        >
          <FiLogOut className="w-5 h-5" />
          Exit to Platform
        </button>
      </div>
    </div>
  );
};

export default EmployerSidebar;
