import { motion } from 'framer-motion';
import { FiEdit2, FiUpload, FiMapPin, FiBook } from 'react-icons/fi';

const ProfileHeader = ({ user }) => {
  return (
    <div className="glass rounded-[2rem] p-6 sm:p-8 flex flex-col md:flex-row items-center md:items-start gap-6 relative overflow-hidden">
      
      {/* Decorative Background Blob */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl pointer-events-none" />

      {/* Avatar Container */}
      <div className="relative group shrink-0">
        <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-tr from-primary-500 to-blue-500 shadow-xl shadow-primary-500/20">
          <div className="w-full h-full rounded-full bg-dark-900 overflow-hidden flex items-center justify-center relative">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-4xl font-bold bg-gradient-to-tr from-primary-400 to-blue-400 bg-clip-text text-transparent">
                {user?.name?.charAt(0) || 'U'}
              </span>
            )}
            
            {/* Hover Edit Overlay */}
            <div className="absolute inset-0 bg-dark-900/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
              <FiUpload className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* User Details */}
      <div className="flex-1 text-center md:text-left z-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">{user?.name}</h1>
        <p className="text-primary-400 font-medium mb-4">{user?.email}</p>
        
        <div className="flex flex-col sm:flex-row items-center md:items-start gap-3 sm:gap-6 text-dark-300 text-sm">
          <div className="flex items-center gap-2">
            <FiBook className="w-4 h-4 text-dark-400" />
            <span>{user?.education} &bull; {user?.college}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiMapPin className="w-4 h-4 text-dark-400" />
            <span>{user?.location || 'Remote'}</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-row md:flex-col gap-3 shrink-0 w-full md:w-auto z-10 pt-4 md:pt-0">
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 md:flex-none px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-semibold border border-white/10 transition-colors flex items-center justify-center gap-2"
        >
          <FiEdit2 className="w-4 h-4" /> Edit Profile
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 md:flex-none px-5 py-2.5 bg-gradient-to-r from-primary-600 to-blue-600 hover:from-primary-500 hover:to-blue-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-primary-500/25 transition-all flex items-center justify-center gap-2"
        >
          <FiUpload className="w-4 h-4" /> Upload Resume
        </motion.button>
      </div>

    </div>
  );
};

export default ProfileHeader;
