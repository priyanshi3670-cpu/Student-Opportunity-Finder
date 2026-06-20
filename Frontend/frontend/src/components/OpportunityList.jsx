import { motion } from 'framer-motion';
import { FiInbox } from 'react-icons/fi';
import OpportunityCard from './OpportunityCard';

const OpportunityList = ({ opportunities, loading, viewMode = 'grid' }) => {
  if (loading) {
    return (
      <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "flex flex-col gap-6"}>
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`glass-strong rounded-2xl p-6 animate-pulse bg-white/5 border border-white/5 ${viewMode === 'grid' ? 'h-[340px]' : 'h-[200px]'}`}>
            <div className="h-4 w-24 bg-white/10 rounded-full mb-6" />
            <div className="h-6 w-3/4 bg-white/10 rounded mb-4" />
            <div className="h-4 w-1/2 bg-white/10 rounded mb-8" />
            <div className="space-y-3 mb-8">
              <div className="h-3 w-full bg-white/10 rounded" />
              <div className="h-3 w-5/6 bg-white/10 rounded" />
            </div>
            <div className="mt-auto flex justify-between">
              <div className="h-8 w-1/3 bg-white/10 rounded-lg" />
              <div className="h-8 w-24 bg-white/10 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (opportunities.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="flex flex-col items-center justify-center py-24 px-4 text-center glass rounded-3xl border border-white/5"
      >
        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 shadow-inner">
          <FiInbox className="w-8 h-8 text-dark-400" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">No opportunities found</h3>
        <p className="text-dark-400 max-w-sm mx-auto">
          We couldn't find anything matching your current filters. Try adjusting your search criteria or clearing filters.
        </p>
      </motion.div>
    );
  }

  return (
    <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "flex flex-col gap-6"}>
      {opportunities.map((opp, index) => (
        <OpportunityCard key={opp.id} opp={opp} index={index} viewMode={viewMode} />
      ))}
    </div>
  );
};

export default OpportunityList;
