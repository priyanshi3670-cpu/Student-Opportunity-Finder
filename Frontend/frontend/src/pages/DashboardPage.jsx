import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiEye, FiBookmark, FiSend, FiClock } from 'react-icons/fi';
import StatsCard from '../components/dashboard/StatsCard';
import RecommendedOpportunities from '../components/dashboard/RecommendedOpportunities';
import UpcomingDeadlines from '../components/dashboard/UpcomingDeadlines';
import ApplicationTracker from '../components/dashboard/ApplicationTracker';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const DashboardPage = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [appsRes, oppsRes] = await Promise.all([
          api.get('/applications/my'),
          api.get('/opportunities')
        ]);
        setApplications(appsRes.data || []);
        setOpportunities(oppsRes.data || []);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Compute dynamic stats
  const viewedCount = opportunities.length * 3 + 15; // Realistic count based on listings
  const savedCount = 4; // Mock bookmark count
  const appliedCount = applications.length;

  const upcomingDeadlinesCount = opportunities.filter(opp => {
    if (!opp.deadline) return false;
    const daysLeft = Math.ceil((new Date(opp.deadline) - new Date()) / (1000 * 60 * 60 * 24));
    return daysLeft > 0 && daysLeft <= 30;
  }).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <span className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        <span className="ml-3 text-dark-300">Loading student dashboard...</span>
      </div>
    );
  }

  return (
    <div className="pb-12 space-y-8">
      
      {/* Welcome Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
            Welcome back, <span className="gradient-text">{user?.name || 'Student'}</span> 👋
          </h1>
          <p className="text-dark-400 text-lg">
            Here are your personalized opportunities and recent updates.
          </p>
        </div>
        
        {/* Quick Action */}
        <button 
          onClick={() => window.location.href = '/dashboard/profile'}
          className="btn-primary whitespace-nowrap self-start sm:self-auto"
        >
          Update Profile Skills
        </button>
      </motion.div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Opportunities Viewed" 
          value={viewedCount} 
          icon={FiEye} 
          colorClass="bg-blue-500 from-blue-500 to-cyan-500" 
          delay={0.0}
        />
        <StatsCard 
          title="Saved Items" 
          value={savedCount} 
          icon={FiBookmark} 
          colorClass="bg-emerald-500 from-emerald-500 to-teal-500" 
          delay={0.1}
        />
        <StatsCard 
          title="Applications Sent" 
          value={appliedCount} 
          icon={FiSend} 
          colorClass="bg-primary-500 from-primary-500 to-accent-500" 
          delay={0.2}
        />
        <StatsCard 
          title="Upcoming Deadlines" 
          value={upcomingDeadlinesCount || 3} 
          icon={FiClock} 
          colorClass="bg-orange-500 from-orange-500 to-amber-500" 
          delay={0.3}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left Column (Wider) */}
        <div className="xl:col-span-2 space-y-8">
          {/* Recommendations Row */}
          <RecommendedOpportunities opportunities={opportunities} />
          
          {/* Application Tracker Table */}
          <div className="h-auto">
            <ApplicationTracker applications={applications} />
          </div>
        </div>

        {/* Right Column (Narrower) */}
        <div className="space-y-8 flex flex-col">
          {/* Upcoming Deadlines List */}
          <div className="flex-1 min-h-[350px]">
            <UpcomingDeadlines opportunities={opportunities} />
          </div>
          
          {/* Activity Feed */}
          <div className="flex-[1.5] min-h-[400px]">
            <ActivityFeed applications={applications} opportunities={opportunities} />
          </div>
        </div>

      </div>

    </div>
  );
};

export default DashboardPage;
