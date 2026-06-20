import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiCheckCircle } from 'react-icons/fi';
import OpportunityCard from '../OpportunityCard';

const PreviewModal = ({ isOpen, onClose, formData }) => {
  if (!isOpen) return null;

  // Convert form data format to the expected OpportunityCard mock format
  const previewOpp = {
    id: 'preview',
    title: formData.title || 'Untitled Opportunity',
    organization: formData.organization || 'Your Company',
    location: formData.location || 'Not specified',
    deadline: formData.deadline || new Date().toISOString(),
    category: formData.type || 'Internship',
    skills: formData.skills.length > 0 ? formData.skills : ['Add skills'],
    description: formData.description || 'Description will appear here...',
    matchPercent: 100, // Dummy for preview
    trending: false,
    verified: true,
    postedAt: new Date().toISOString(),
    stipend: formData.stipend || 'Not specified',
    experienceLevel: formData.experienceLevel || 'Not specified'
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-dark-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="bg-dark-900 border border-white/10 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden relative"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/5 bg-dark-900/50">
            <div>
               <h3 className="text-xl font-bold text-white flex items-center gap-2">
                 <FiCheckCircle className="w-5 h-5 text-emerald-400" />
                 Preview Listing
               </h3>
               <p className="text-sm text-dark-400 mt-1">This is how your listing will appear to candidates.</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-dark-400 hover:text-white glass rounded-full transition-colors"
            >
              <FiX className="w-6 h-6" />
            </button>
          </div>

          {/* Content Area */}
          <div className="p-8 bg-dark-900 relative">
             <div className="absolute inset-0 bg-gradient-to-br from-primary-900/10 via-transparent to-accent-900/10 pointer-events-none" />
             
             <h4 className="text-sm font-semibold text-dark-300 uppercase tracking-wider mb-4 border-b border-white/5 pb-2">Feed Card View</h4>
             <div className="max-w-md mx-auto mb-12">
               {/* Render the actual card they will see */}
               <OpportunityCard opp={previewOpp} index={0} viewMode="grid" />
             </div>

             <h4 className="text-sm font-semibold text-dark-300 uppercase tracking-wider mb-4 border-b border-white/5 pb-2">Full Details View (Summary)</h4>
             <div className="glass-strong rounded-2xl p-6 border border-white/5 text-sm text-dark-300 space-y-4">
                <div>
                   <strong className="text-white block mb-1">Roles & Responsibilities:</strong>
                   <p>{formData.responsibilities || "Not filled"}</p>
                </div>
                <div>
                   <strong className="text-white block mb-1">Eligibility Criteria:</strong>
                   <p>{formData.eligibility || "Not filled"}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div>
                     <strong className="text-white block mb-1">Mode:</strong>
                     <p>{formData.mode || "Not filled"}</p>
                   </div>
                   <div>
                     <strong className="text-white block mb-1">Duration:</strong>
                     <p>{formData.duration || "Not filled"}</p>
                   </div>
                </div>
             </div>
          </div>

          {/* Footer Action */}
          <div className="p-6 border-t border-white/5 bg-dark-900/50 flex justify-end">
             <button 
               onClick={onClose}
               className="px-6 py-2.5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl font-semibold text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all"
             >
               Close Preview
             </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PreviewModal;
