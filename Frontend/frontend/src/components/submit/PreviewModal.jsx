import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import OpportunityCard from '../OpportunityCard'; // Reusing our grid card for preview

const PreviewModal = ({ isOpen, onClose, formData }) => {
  if (!isOpen) return null;

  // We need to map our form data to the shape that OpportunityCard expects
  const mockOpportunity = {
    id: 'preview-1',
    title: formData.title || 'Untitled Opportunity',
    organization: formData.organization || 'Organization Name',
    category: formData.category || 'Internship',
    location: formData.location || 'Remote',
    deadline: formData.deadline || new Date().toISOString().split('T')[0],
    description: formData.description || 'Description will appear here...',
    benefits: formData.benefits || '',
    eligibility: formData.eligibility || '',
    link: formData.link || '#',
    skills: formData.skills || [],
    tags: formData.tags || [],
    badge: 'Preview' // A special badge just for the preview card
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-dark-950/90 backdrop-blur-md"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-md"
        >
          {/* Close button outside the card to not interfere with the card's native styling */}
          <button 
            onClick={onClose}
            className="absolute -top-12 right-0 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/5"
          >
            <FiX className="w-5 h-5" />
          </button>
          
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">Live Preview</h2>
            <p className="text-dark-300 text-sm">This is how your opportunity will appear to students globally on the Explore feed.</p>
          </div>

          {/* We render it inside a max-w container to emulate the grid width */}
          <div className="w-full shadow-2xl shadow-primary-500/10 rounded-2xl">
            <OpportunityCard opp={{...mockOpportunity, matchPercent: 100}} />
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default PreviewModal;
