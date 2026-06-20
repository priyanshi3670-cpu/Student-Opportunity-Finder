import { FiActivity, FiMoreVertical } from 'react-icons/fi';
import { mockApplications } from '../../data/mockOpportunities';

const statusStyles = {
  'Applied': 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  'Under Review': 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
  'Accepted': 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
  'Rejected': 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
};

const ApplicationTracker = ({ applications = [] }) => {
  const list = applications.length > 0 ? applications : mockApplications;

  return (
    <div className="glass-strong rounded-3xl overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary-500/10 border border-primary-500/20">
            <FiActivity className="w-5 h-5 text-primary-400" />
          </div>
          <h2 className="text-lg font-bold text-white">Application Tracker</h2>
        </div>
        <button 
          onClick={() => window.location.href = '/dashboard/tracker'}
          className="text-sm font-semibold text-primary-400 hover:text-primary-300 transition-colors"
        >
          View All
        </button>
      </div>

      <div className="flex-1 overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-dark-900/50 border-b border-white/5">
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-dark-300 uppercase">Opportunity</th>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-dark-300 uppercase">Date Applied</th>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-dark-300 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-semibold tracking-wider text-dark-300 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {list.slice(0, 4).map((app) => {
              const opportunityTitle = app.opportunity ? app.opportunity.title : 'Opportunity';
              const organizationName = app.opportunity ? (app.opportunity.organization || 'Tech Corp') : 'Company';
              const appliedDate = app.appliedDate || app.created_at || app.createdAt || new Date();
              const status = app.status || 'Applied';

              return (
                <tr key={app.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white group-hover:text-primary-300 transition-colors">
                        {opportunityTitle}
                      </span>
                      <span className="text-xs text-dark-400">
                        {organizationName}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-dark-300">
                      {new Date(appliedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${statusStyles[status] || statusStyles['Applied']}`}>
                      {status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button className="p-2 text-dark-400 hover:text-white rounded-lg hover:bg-white/10 transition-all">
                      <FiMoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ApplicationTracker;
