import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiDownload, FiUser, FiExternalLink } from 'react-icons/fi';
import api from '../../services/api';

const mapStatusToBackend = (frontendStatus) => {
  switch (frontendStatus) {
    case 'New': return 'applied';
    case 'Under Review': return 'pending';
    case 'Interviewed': return 'shortlisted';
    case 'Accepted': return 'accepted';
    case 'Rejected': return 'rejected';
    default: return 'applied';
  }
};

const mapStatusToFrontend = (backendStatus) => {
  switch (backendStatus) {
    case 'applied': return 'New';
    case 'pending': return 'Under Review';
    case 'shortlisted': return 'Interviewed';
    case 'accepted': return 'Accepted';
    case 'rejected': return 'Rejected';
    default: return 'New';
  }
};

const ApplicantListModal = ({ isOpen, onClose, opportunityTitle, opportunityId }) => {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplicants = async () => {
    if (!opportunityId) return;
    try {
      setLoading(true);
      const response = await api.get(`/applications/opportunity/${opportunityId}`);
      setApplicants(response.data);
    } catch (err) {
      console.error("Error fetching applicants:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchApplicants();
    }
  }, [isOpen, opportunityId]);

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      const backendStatus = mapStatusToBackend(newStatus);
      await api.put(`/applications/${applicationId}`, { status: backendStatus });
      fetchApplicants();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to update status.");
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           onClick={onClose}
           className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[85vh] flex flex-col glass-strong border border-white/10 shadow-2xl rounded-3xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10 shrink-0">
            <div>
              <h2 className="text-xl font-bold text-white">Applicants</h2>
              <p className="text-sm text-primary-400">{opportunityTitle}</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-dark-400 hover:text-white bg-dark-900 hover:bg-white/10 rounded-full transition-colors"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* List Content */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
            {loading ? (
              <div className="text-center py-20 text-dark-400">Loading applicants...</div>
            ) : applicants.length === 0 ? (
              <div className="text-center py-20 text-dark-400">No applicants for this opportunity yet.</div>
            ) : (
              applicants.map((application) => {
                const student = application.student || {};
                const currentStatus = mapStatusToFrontend(application.status);
                const randomMatch = Math.floor(Math.random() * 20) + 80; // Mock profile match score
                
                return (
                  <div key={application.id} className="glass rounded-2xl p-5 border border-white/5 hover:border-primary-500/20 transition-colors flex flex-col md:flex-row gap-4 items-start md:items-center justify-between group">
                     
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-white/10 flex items-center justify-center shrink-0">
                           <FiUser className="w-5 h-5 text-dark-200" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-white flex items-center gap-2">
                               {student.name || 'Anonymous Student'} 
                               <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-md">
                                  {randomMatch}% Match
                               </span>
                            </h3>
                            <p className="text-xs text-dark-300">{student.email || 'No Email'}</p>
                            <p className="text-xs text-dark-400 mt-1 italic">{student.bio || 'No bio provided'}</p>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                               {student.skills && student.skills.map(skill => (
                                  <span key={skill} className="text-[10px] font-semibold px-2 py-0.5 bg-dark-900 border border-white/5 rounded text-dark-200">
                                     {skill}
                                  </span>
                               ))}
                            </div>
                        </div>
                     </div>

                     <div className="flex items-center gap-2 w-full md:w-auto">
                        <select 
                          value={currentStatus}
                          onChange={(e) => handleStatusChange(application.id, e.target.value)}
                          className="bg-dark-900 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:border-primary-500 outline-none flex-1 md:w-32"
                        >
                           <option value="New">New</option>
                           <option value="Under Review">Reviewing</option>
                           <option value="Interviewed">Interviewed</option>
                           <option value="Accepted">Accepted</option>
                           <option value="Rejected">Rejected</option>
                        </select>
                        <a 
                          href={application.resume_url || '#'} 
                          target="_blank" 
                          rel="noreferrer"
                          className="p-2 text-dark-300 hover:text-accent-400 hover:bg-accent-500/10 rounded-lg transition-colors tooltip flex items-center" 
                          title="Download Resume"
                        >
                           <FiDownload className="w-4 h-4" />
                        </a>
                     </div>

                  </div>
                );
              })
            )}
          </div>

          {/* Footer Action */}
          <div className="p-6 border-t border-white/10 shrink-0 bg-dark-950/50 flex justify-end gap-3">
             <button className="px-5 py-2.5 text-sm font-semibold text-white glass rounded-xl hover:bg-white/10 transition-colors">
                 Export as CSV
             </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ApplicantListModal;
