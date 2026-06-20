import { FiBell, FiAlertCircle, FiCheckCircle, FiInfo } from 'react-icons/fi';
import { mockActivities } from '../../data/mockOpportunities';

const iconMap = {
  deadline: <FiAlertCircle className="w-4 h-4 text-orange-400" />,
  status: <FiCheckCircle className="w-4 h-4 text-emerald-400" />,
  match: <FiInfo className="w-4 h-4 text-primary-400" />,
};

const bgMap = {
  deadline: 'bg-orange-500/10 border-orange-500/20',
  status: 'bg-emerald-500/10 border-emerald-500/20',
  match: 'bg-primary-500/10 border-primary-500/20',
};

const ActivityFeed = ({ applications = [], opportunities = [] }) => {
  const dynamicActivities = [];

  // Populate application status activities
  applications.forEach(app => {
    const orgName = app.opportunity ? (app.opportunity.organization || 'Tech Company') : 'Company';
    const status = app.status || 'Applied';
    const date = app.appliedDate || app.created_at || app.createdAt;
    
    dynamicActivities.push({
      id: `app-${app.id}`,
      type: 'status',
      message: `Your application to ${orgName} is currently: ${status}.`,
      time: date ? new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Recent',
      read: true
    });
  });

  // Populate new opportunity matches
  opportunities.slice(0, 2).forEach(opp => {
    dynamicActivities.push({
      id: `opp-${opp.id}`,
      type: 'match',
      message: `New match found: ${opp.title} at ${opp.organization || 'Tech Partner'}.`,
      time: opp.created_at ? new Date(opp.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'Recent',
      read: true
    });
  });

  const list = dynamicActivities.length > 0 ? dynamicActivities.slice(0, 4) : mockActivities;

  return (
    <div className="glass-strong rounded-3xl p-6 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20">
          <FiBell className="w-5 h-5 text-violet-400" />
        </div>
        <h2 className="text-lg font-bold text-white">Recent Activity</h2>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto pr-2 custom-scrollbar relative">
        {/* Timeline line */}
        <div className="absolute left-[19px] top-2 bottom-2 w-px bg-white/10" />

        {list.map((activity) => (
          <div key={activity.id} className="relative flex gap-4">
            {/* Timeline icon */}
            <div className={`relative z-10 w-10 h-10 shrink-0 rounded-full border flex items-center justify-center ${bgMap[activity.type] || bgMap['match']} shadow-sm`}>
              {iconMap[activity.type] || iconMap['match']}
            </div>

            <div className="flex-1 bg-dark-900/50 border border-white/5 rounded-2xl p-4 group hover:bg-white/5 hover:border-white/10 transition-all cursor-pointer">
              <div className="flex justify-between items-start gap-4 mb-1">
                <p className={`text-sm leading-relaxed ${activity.read ? 'text-dark-200 group-hover:text-dark-100' : 'text-white font-medium'}`}>
                  {activity.message}
                </p>
                {!activity.read && <span className="w-2 h-2 shrink-0 rounded-full bg-primary-500 mt-1.5" />}
              </div>
              <span className="text-xs text-dark-400">{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
