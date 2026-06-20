import { motion } from 'framer-motion';
import { FiBriefcase, FiUsers, FiEye, FiCheckCircle, FiArrowUpRight } from 'react-icons/fi';

const EmployerDashboard = () => {
  const stats = [
    { label: 'Active Listings', value: '4', icon: FiBriefcase, trend: '+1', color: 'from-blue-500 to-cyan-500' },
    { label: 'Total Applications', value: '1,280', icon: FiUsers, trend: '+124', color: 'from-purple-500 to-pink-500' },
    { label: 'Total Views', value: '45.2k', icon: FiEye, trend: '+5.2k', color: 'from-amber-500 to-orange-500' },
    { label: 'Hires Made', value: '12', icon: FiCheckCircle, trend: '+2', color: 'from-emerald-500 to-teal-500' },
  ];

  const recentActivity = [
    { id: 1, action: 'New application received', target: 'Frontend Developer Intern', time: '5 mins ago', user: 'Alex S.' },
    { id: 2, action: 'Listing approved by admin', target: 'Data Science Intern', time: '2 hours ago', user: 'System' },
    { id: 3, action: 'New application received', target: 'Frontend Developer Intern', time: '3 hours ago', user: 'Maria J.' },
    { id: 4, action: 'Listing expiring soon', target: 'Backend Engineer (New Grad)', time: '1 day ago', user: 'System' },
  ];

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-10">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-white mb-2">Welcome back, Team TechNova 👋</h1>
        <p className="text-dark-300">Here's what's happening with your active listings today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-strong p-6 rounded-3xl border border-white/5 relative overflow-hidden group"
          >
            <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${stat.color} opacity-20 blur-3xl rounded-full group-hover:opacity-40 transition-opacity`} />
            
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl bg-dark-900 border border-white/5 text-white`}>
                 <stat.icon className="w-6 h-6" />
              </div>
              <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg">
                <FiArrowUpRight className="w-3 h-3" /> {stat.trend}
              </span>
            </div>
            
            <div>
               <h3 className="text-3xl font-extrabold text-white mb-1">{stat.value}</h3>
               <p className="text-sm font-semibold text-dark-300">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         
         {/* Main Chart Area (Mocked) */}
         <div className="lg:col-span-2 glass-strong rounded-3xl p-6 sm:p-8 border border-white/5 h-[400px] flex flex-col justify-between">
            <div>
               <h2 className="text-xl font-bold text-white mb-1">Application Velocity</h2>
               <p className="text-sm text-dark-300">Applications received over the last 7 days</p>
            </div>
            {/* Mock Chart Visualization */}
            <div className="flex-1 mt-8 mb-4 flex items-end justify-between gap-2 px-4 border-b border-white/10 pb-4 relative">
               {/* Grid lines */}
               <div className="absolute inset-x-0 bottom-1/3 border-b border-white/5 border-dashed" />
               <div className="absolute inset-x-0 bottom-2/3 border-b border-white/5 border-dashed" />
               
               {[30, 45, 25, 60, 80, 55, 95].map((h, i) => (
                  <motion.div 
                     key={i}
                     initial={{ height: 0 }}
                     animate={{ height: `${h}%` }}
                     transition={{ delay: i * 0.1, type: "spring" }}
                     className="w-full max-w-[40px] bg-gradient-to-t from-primary-600 to-accent-500 rounded-t-lg relative group"
                  >
                     <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-dark-950 text-xs font-bold py-1 px-2 rounded-lg transition-opacity flex items-center justify-center pointer-events-none">
                        {h * 2}
                     </div>
                  </motion.div>
               ))}
            </div>
            <div className="flex items-center justify-between text-xs text-dark-400 font-semibold px-4">
               <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
         </div>

         {/* Recent Activity */}
         <div className="glass-strong rounded-3xl p-6 sm:p-8 border border-white/5 flex flex-col">
            <h2 className="text-xl font-bold text-white mb-6">Recent Activity</h2>
            <div className="flex-1 space-y-6">
               {recentActivity.map((activity, i) => (
                  <div key={activity.id} className="relative pl-6">
                     <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-primary-500 ring-4 ring-primary-500/20" />
                     {i !== recentActivity.length - 1 && <div className="absolute left-1 top-4 w-px h-full bg-white/10" />}
                     
                     <p className="text-sm font-semibold text-white mb-0.5">{activity.action}</p>
                     <p className="text-xs text-primary-400 mb-1">{activity.target}</p>
                     <p className="text-xs text-dark-400 flex justify-between">
                        <span>By {activity.user}</span>
                        <span>{activity.time}</span>
                     </p>
                  </div>
               ))}
            </div>
            <button className="w-full py-3 mt-6 text-sm font-bold text-dark-300 hover:text-white glass rounded-xl transition-all">
               View All Activity
            </button>
         </div>

      </div>

    </div>
  );
};

export default EmployerDashboard;
