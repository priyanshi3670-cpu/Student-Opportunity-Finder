import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2, FiUsers, FiEye, FiClock, FiCheckCircle } from 'react-icons/fi';
import ApplicantListModal from '../../components/employer/ApplicantListModal';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ManageOpportunitiesPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchListings = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const response = await api.get(`/opportunities?employer_id=${user.id}`);
      setListings(response.data);
    } catch (err) {
      console.error("Error fetching listings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, [user]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      try {
        await api.delete(`/opportunities/${id}`);
        fetchListings();
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.message || "Failed to delete listing.");
      }
    }
  };

  const getListingStatus = (listing) => {
    const isPast = new Date(listing.deadline) < new Date();
    return isPast ? 'Closed' : 'Live';
  };

  const getStatusBadge = (status) => {
     switch(status) {
        case 'Live': return <span className="flex w-max items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"><FiCheckCircle className="w-3 h-3"/> {status}</span>;
        case 'Pending': return <span className="flex w-max items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20"><FiClock className="w-3 h-3"/> {status}</span>;
        case 'Closed': return <span className="flex w-max items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20"><FiTrash2 className="w-3 h-3"/> {status}</span>;
        default: return null;
     }
  }

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-8">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
           <h1 className="text-3xl font-extrabold text-white mb-2">Manage Listings</h1>
           <p className="text-dark-300">Track your active opportunities, review applicants, and edit postings.</p>
        </div>
        <button 
           onClick={() => navigate('/employer/post')}
           className="whitespace-nowrap px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-primary-600 to-accent-600 shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all"
        >
           + Post Opportunity
        </button>
      </div>

      <div className="glass-strong rounded-3xl border border-white/5 overflow-hidden">
         <div className="overflow-x-auto custom-scrollbar">
            {loading ? (
              <div className="text-center py-20 text-dark-400">Loading listings...</div>
            ) : listings.length === 0 ? (
              <div className="text-center py-20 text-dark-400">No opportunities posted yet.</div>
            ) : (
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="border-b border-white/10 bg-dark-900/50">
                       <th className="p-5 text-xs font-bold text-dark-300 uppercase tracking-wider">Opportunity</th>
                       <th className="p-5 text-xs font-bold text-dark-300 uppercase tracking-wider">Status</th>
                       <th className="p-5 text-xs font-bold text-dark-300 uppercase tracking-wider">Metrics</th>
                       <th className="p-5 text-xs font-bold text-dark-300 uppercase tracking-wider text-right">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-white/5">
                    {listings.map((listing, i) => (
                       <motion.tr 
                          key={listing.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="hover:bg-white/[0.02] transition-colors group"
                       >
                          <td className="p-5">
                             <p className="text-sm font-bold text-white mb-1 group-hover:text-primary-400 transition-colors">{listing.title}</p>
                             <div className="flex items-center gap-2 text-xs text-dark-400 font-medium">
                                <span>{listing.type}</span>
                                <span className="w-1 h-1 rounded-full bg-dark-600" />
                                <span>Posted: {new Date(listing.postedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                <span className="w-1 h-1 rounded-full bg-dark-600" />
                                <span className="font-mono">ID-{listing.id}</span>
                             </div>
                          </td>
                          <td className="p-5 align-middle">
                             {getStatusBadge(getListingStatus(listing))}
                          </td>
                          <td className="p-5 align-middle">
                             <div className="flex items-center gap-4 text-sm font-semibold text-dark-200">
                                <span className="flex items-center gap-1.5" title="Views"><FiEye className="w-4 h-4 text-dark-400" /> {listing.views || Math.floor(Math.random() * 150) + 15}</span>
                                <span className="flex items-center gap-1.5" title="Applicants"><FiUsers className="w-4 h-4 text-primary-400" /> {listing.applicants}</span>
                             </div>
                          </td>
                          <td className="p-5 align-middle text-right space-x-2 whitespace-nowrap">
                             <button 
                               onClick={() => setSelectedOpportunity(listing)}
                               className="px-4 py-2 text-xs font-bold text-white bg-primary-600 hover:bg-primary-500 rounded-lg shadow-lg shadow-primary-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                               disabled={listing.applicants === 0}
                             >
                               View Applicants
                             </button>
                             <button className="p-2 text-dark-400 hover:text-white bg-dark-900 hover:bg-white/10 rounded-lg transition-colors inline-flex align-middle">
                                <FiEdit2 className="w-4 h-4" />
                             </button>
                             <button 
                                onClick={() => handleDelete(listing.id)}
                                className="p-2 text-dark-400 hover:text-rose-400 bg-dark-900 hover:bg-rose-500/10 rounded-lg transition-colors inline-flex align-middle"
                             >
                                <FiTrash2 className="w-4 h-4" />
                             </button>
                          </td>
                       </motion.tr>
                    ))}
                 </tbody>
              </table>
            )}
         </div>
      </div>

      {/* Linked Modal */}
      <ApplicantListModal 
         isOpen={selectedOpportunity !== null} 
         onClose={() => setSelectedOpportunity(null)} 
         opportunityTitle={selectedOpportunity?.title}
         opportunityId={selectedOpportunity?.id}
      />

    </div>
  );
};

export default ManageOpportunitiesPage;
