import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiClock, FiBookmark, FiZap, FiCheckCircle, FiShare2 } from 'react-icons/fi';
import { HiOutlineHeart, HiHeart } from 'react-icons/hi';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const isAdmin = false; // Set to false to hide admin buttons in default views

const categoryBadge = {
  Internship: 'from-blue-500 to-cyan-500',
  Fellowship: 'from-indigo-500 to-violet-500',
  Hackathon: 'from-purple-500 to-pink-500',
  Scholarship: 'from-emerald-500 to-teal-500',
  Competition: 'from-amber-500 to-orange-500',
  Research: 'from-rose-500 to-red-500',
};

const OpportunityCard = ({ opp, index, viewMode = 'grid' }) => {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);

  // Calculate days left
  const daysLeft = Math.ceil((new Date(opp.deadline) - new Date()) / (1000 * 60 * 60 * 24));
  const isUrgent = daysLeft <= 7 && daysLeft > 0;

  const handleApply = async () => {
    if (!user) {
      alert("Please login to apply.");
      return;
    }
    try {
      await api.post(`/applications/${opp.id}`, {
        resume_url: user.resume || 'http://example.com/resume.pdf'
      });
      setApplied(true);
      alert("Application submitted successfully!");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to submit application.");
    }
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ x: 4 }}
        className="group glass-strong rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 relative flex flex-col sm:flex-row items-start sm:items-center gap-6 p-5 sm:p-6"
      >
        {/* Left side category indicator */}
        <div className={`absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b ${categoryBadge[opp.category] || 'from-dark-500 to-dark-400'}`} />

        <div className="flex-1 flex flex-col sm:flex-row gap-6 w-full">
          {/* Main info */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <span className={`text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r ${categoryBadge[opp.category] || 'from-dark-500 to-dark-400'} text-white shadow-sm`}>
                {opp.category}
              </span>
              {opp.trending && (
                <span className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <FiZap className="w-3 h-3" /> Trending
                </span>
              )}
            </div>
            
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1 group-hover:text-primary-300 transition-colors">
              {opp.title}
            </h3>
            <div className="flex items-center gap-1.5 text-sm text-dark-300 font-medium mb-3">
              {opp.organization}
              {opp.verified && <FiCheckCircle className="w-3.5 h-3.5 text-primary-400" />}
            </div>

            <div className="flex flex-wrap gap-2">
              {opp.skills.slice(0, 4).map(skill => (
                <span key={skill} className="text-xs font-medium px-2 py-1 bg-white/5 border border-white/10 rounded-md text-dark-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Meta & Match */}
          <div className="flex flex-col sm:items-end justify-center gap-3 sm:min-w-[200px] border-t border-white/5 sm:border-t-0 sm:border-l sm:pl-6 pt-4 sm:pt-0 mt-2 sm:mt-0">
            <div className="flex items-center gap-1.5 text-sm text-dark-400 font-medium">
              <FiMapPin className="w-4 h-4" /> {opp.location}
            </div>
            <div className={`flex items-center gap-1.5 text-sm font-medium ${isUrgent ? 'text-rose-400' : 'text-dark-400'}`}>
              <FiClock className="w-4 h-4" /> 
              {isUrgent ? `${daysLeft} days left` : new Date(opp.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
            {opp.stipend && (
              <div className="flex items-center gap-1.5 text-sm text-emerald-400 font-medium whitespace-nowrap">
                <span className="bg-emerald-500/10 px-2 py-0.5 rounded text-xs border border-emerald-500/20">{opp.stipend}</span>
              </div>
            )}
            {opp.experienceLevel && (
              <div className="flex items-center gap-1.5 text-sm text-dark-400 font-medium">
                <span className="bg-white/5 px-2 py-0.5 rounded text-xs border border-white/10">{opp.experienceLevel}</span>
              </div>
            )}
            
            <div className="flex items-center gap-2 mt-1 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
              <span className="text-xs text-dark-400">Match:</span>
              <span className={`text-sm font-bold ${opp.matchPercent >= 80 ? 'text-emerald-400' : opp.matchPercent >= 50 ? 'text-amber-400' : 'text-rose-400'}`}>
                {opp.matchPercent}%
              </span>
            </div>
          </div>
        </div>

        {/* Actions - List View */}
        <div className="flex sm:flex-col gap-2 w-full sm:w-auto mt-4 sm:mt-0 pt-4 sm:pt-0 border-t border-white/5 sm:border-t-0">
          <button 
            disabled={applied}
            onClick={handleApply}
            className="flex-1 sm:flex-none px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl hover:shadow-lg hover:shadow-primary-500/25 active:scale-95 transition-all text-center flex justify-center items-center gap-2 disabled:opacity-50"
          >
            {applied ? 'Applied' : 'Apply Now'}
          </button>
          
          <div className="flex gap-2 justify-end sm:justify-start">
            <button className="p-2.5 flex-1 glass rounded-xl text-dark-300 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-center border border-white/10" title="View Details">
              Details
            </button>
            <button
              onClick={() => setSaved(!saved)}
              className="p-2.5 flex-none glass rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center border border-white/10"
              title="Save Bookmark"
            >
              {saved ? (
                <HiHeart className="w-5 h-5 text-rose-500" />
              ) : (
                <HiOutlineHeart className="w-5 h-5 text-dark-400 group-hover:text-dark-300" />
              )}
            </button>
            <button className="p-2.5 flex-none glass rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center border border-white/10" title="Share">
              <FiShare2 className="w-4 h-4 text-dark-400 group-hover:text-dark-300" />
            </button>
          </div>
          
          {isAdmin && (
            <div className="flex gap-2 mt-2 pt-2 border-t border-white/10 justify-end sm:justify-start">
               <button className="p-2 text-xs flex-1 text-dark-400 hover:text-white bg-dark-900 hover:bg-white/10 rounded-lg transition-colors border border-white/10">Edit</button>
               <button className="p-2 text-xs flex-1 text-dark-400 hover:text-rose-400 bg-dark-900 hover:bg-rose-500/10 rounded-lg transition-colors border border-white/10">Delete</button>
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  // Grid layout (default)
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group glass-strong rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 relative flex flex-col h-full"
    >
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${categoryBadge[opp.category] || 'from-dark-500 to-dark-400'}`} />

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r ${categoryBadge[opp.category] || 'from-dark-500 to-dark-400'} text-white shadow-sm`}>
              {opp.category}
            </span>
            {opp.trending && (
              <span className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <FiZap className="w-3 h-3" /> Trending
              </span>
            )}
          </div>
          <button
            onClick={() => setSaved(!saved)}
            className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
          >
            {saved ? (
              <HiHeart className="w-5 h-5 text-rose-500" />
            ) : (
              <HiOutlineHeart className="w-5 h-5 text-dark-400 group-hover:text-dark-300" />
            )}
          </button>
        </div>

        <div className="mb-4">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-1.5 group-hover:text-primary-300 transition-colors line-clamp-2">
            {opp.title}
          </h3>
          <div className="flex items-center gap-1.5 text-sm text-dark-300 font-medium">
            {opp.organization}
            {opp.verified && <FiCheckCircle className="w-3.5 h-3.5 text-primary-400" />}
          </div>
        </div>

        <div className="flex flex-wrap gap-y-2 gap-x-4 mb-4 text-xs sm:text-sm text-dark-400">
          <span className="flex items-center gap-1.5">
            <FiMapPin className="w-3.5 h-3.5" />
            {opp.location}
          </span>
          <span className={`flex items-center gap-1.5 ${isUrgent ? 'text-rose-400 font-medium' : ''}`}>
            <FiClock className="w-3.5 h-3.5" />
            {isUrgent ? `${daysLeft} days left` : new Date(opp.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
          {opp.stipend && (
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="bg-emerald-500/10 px-1.5 py-0.5 rounded text-xs border border-emerald-500/20">{opp.stipend}</span>
            </span>
          )}
          {opp.experienceLevel && (
            <span className="flex items-center gap-1.5 text-dark-400 font-medium">
              <span className="bg-white/5 px-1.5 py-0.5 rounded text-xs border border-white/10">{opp.experienceLevel}</span>
            </span>
          )}
        </div>

        <p className="text-sm text-dark-300 line-clamp-2 mb-4 leading-relaxed flex-1">
          {opp.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {opp.skills.slice(0, 3).map(skill => (
            <span key={skill} className="text-xs font-medium px-2 py-1 bg-white/5 border border-white/10 rounded-md text-dark-200">
              {skill}
            </span>
          ))}
          {opp.skills.length > 3 && (
            <span className="text-xs font-medium px-2 py-1 text-dark-400">
              +{opp.skills.length - 3}
            </span>
          )}
        </div>

        <div className="mt-auto pt-4 border-t border-white/5 flex flex-col gap-3">
          
          <div className="flex items-center justify-between gap-4">
             <div className="flex flex-col">
               <span className="text-xs text-dark-400 mb-0.5">Profile Match</span>
               <div className="flex items-center gap-1.5">
                 <div className="w-12 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                   <div 
                     className={`h-full rounded-full ${opp.matchPercent >= 80 ? 'bg-emerald-500' : opp.matchPercent >= 50 ? 'bg-amber-500' : 'bg-rose-500'}`}
                     style={{ width: `${opp.matchPercent}%` }}
                   />
                 </div>
                 <span className="text-xs font-bold text-white">{opp.matchPercent}%</span>
               </div>
             </div>
             
             {isAdmin && (
               <div className="flex gap-1.5">
                 <button className="px-2 py-1 text-xs text-dark-400 hover:text-white bg-dark-900/50 hover:bg-white/10 rounded-md transition-colors border border-white/5">Edit</button>
                 <button className="px-2 py-1 text-xs text-dark-400 hover:text-rose-400 bg-dark-900/50 hover:bg-rose-500/10 rounded-md transition-colors border border-white/5">Delete</button>
               </div>
             )}
          </div>

          <div className="flex items-center justify-between gap-2 mt-1">
            <div className="flex gap-1.5">
               <button className="px-3 py-2 glass rounded-xl text-dark-300 hover:text-white hover:bg-white/10 transition-colors text-xs font-medium" title="View Details">
                 Details
               </button>
               <button onClick={() => setSaved(!saved)} className="p-2 glass rounded-xl text-dark-300 hover:text-white hover:bg-white/10 transition-colors" title="Save Bookmark">
                 {saved ? <HiHeart className="w-4 h-4 text-rose-500" /> : <FiBookmark className="w-4 h-4" />}
               </button>
               <button className="p-2 glass rounded-xl text-dark-300 hover:text-white hover:bg-white/10 transition-colors" title="Share">
                 <FiShare2 className="w-4 h-4" />
               </button>
            </div>
            
            <button 
               disabled={applied}
               onClick={handleApply}
               className="flex-1 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl hover:shadow-lg hover:shadow-primary-500/25 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
             >
               {applied ? 'Applied' : 'Apply'}
             </button>
          </div>
        </div>
       </div>
    </motion.div>
  );
};

export default OpportunityCard;
