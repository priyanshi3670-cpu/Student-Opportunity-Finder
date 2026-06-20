import { motion } from 'framer-motion';
import { FiChevronRight, FiStar } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import OpportunityCard from '../OpportunityCard';
import { mockOpportunities } from '../../data/mockOpportunities';

const RecommendedOpportunities = ({ opportunities = [] }) => {
  const list = opportunities.length > 0 ? opportunities : mockOpportunities;
  const recommendations = [...list]
    .sort((a, b) => (b.matchPercent || 0) - (a.matchPercent || 0))
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary-500/10 text-primary-400">
            <FiStar className="w-5 h-5 fill-current" />
          </div>
          <h2 className="text-xl font-bold text-white">Recommended for You</h2>
        </div>
        <Link to="/explore" className="text-sm font-semibold text-primary-400 hover:text-primary-300 flex items-center gap-1">
          View all <FiChevronRight />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((opp, index) => (
          <OpportunityCard key={opp.id} opp={opp} index={index} />
        ))}
      </div>
    </div>
  );
};

export default RecommendedOpportunities;
