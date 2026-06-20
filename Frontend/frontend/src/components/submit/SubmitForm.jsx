import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiEye, FiSave, FiAlertCircle, FiLoader } from 'react-icons/fi';
import MultiSelectInput from './MultiSelectInput';
import PreviewModal from './PreviewModal';
import SuccessState from './SuccessState';

const SubmitForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    organization: '',
    category: 'Internship',
    location: '',
    description: '',
    eligibility: '',
    benefits: '',
    deadline: '',
    link: '',
    skills: [],
    tags: [],
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const categories = [
    'Internship', 'Scholarship', 'Hackathon', 'Competition', 'Fellowship', 'Research Program'
  ];

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.organization.trim()) newErrors.organization = 'Organization is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.deadline) newErrors.deadline = 'Deadline is required';
    if (!formData.link.trim() || !formData.link.startsWith('http')) newErrors.link = 'A valid official URL (http/https) is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      // Small vibration or scroll to top logic could go here
      return;
    }

    setIsSubmitting(true);
    // Simulate API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // In a real app we'd POST to /api/opportunities here
    }, 1500);
  };

  const handleSaveDraft = () => {
    // In a real app, save to localStorage or backend draft endpoint
    alert("Draft saved locally! (Mock Action)");
  };

  if (isSuccess) {
    return (
      <SuccessState onReset={() => {
        setIsSuccess(false);
        setFormData({
          title: '', organization: '', category: 'Internship', location: '', description: '',
          eligibility: '', benefits: '', deadline: '', link: '', skills: [], tags: [], notes: ''
        });
      }} />
    );
  }

  // Common input classes for the glassmorphism theme
  const inputBaseClass = "w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all";
  const errorClass = "border-red-500 focus:border-red-500 focus:ring-red-500";

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* SECTION 1: Basic Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong rounded-3xl p-6 md:p-8 border border-white/5 shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-400 to-indigo-600 opacity-50 group-hover:opacity-100 transition-opacity" />
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center text-sm border border-blue-500/20">1</span>
            Basic Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-200">Opportunity Title <span className="text-red-400">*</span></label>
              <input 
                type="text" 
                placeholder="e.g. Software Engineering Intern 2026"
                value={formData.title}
                onChange={e => { setFormData({...formData, title: e.target.value}); if (errors.title) setErrors({...errors, title: null}); }}
                className={`${inputBaseClass} ${errors.title ? errorClass : ''}`}
              />
              {errors.title && <p className="text-xs text-red-400 flex items-center gap-1"><FiAlertCircle /> {errors.title}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-200">Organization / Company <span className="text-red-400">*</span></label>
              <input 
                type="text" 
                placeholder="e.g. Google, Harvard, HackClub"
                value={formData.organization}
                onChange={e => { setFormData({...formData, organization: e.target.value}); if (errors.organization) setErrors({...errors, organization: null}); }}
                className={`${inputBaseClass} ${errors.organization ? errorClass : ''}`}
              />
              {errors.organization && <p className="text-xs text-red-400 flex items-center gap-1"><FiAlertCircle /> {errors.organization}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-200">Category</label>
              <select 
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value})}
                className={inputBaseClass}
              >
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-200">Location</label>
              <input 
                type="text" 
                placeholder="e.g. Remote, Bangalore, New York"
                value={formData.location}
                onChange={e => setFormData({...formData, location: e.target.value})}
                className={inputBaseClass}
              />
            </div>
          </div>
        </motion.div>

        {/* SECTION 2: Details */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-strong rounded-3xl p-6 md:p-8 border border-white/5 shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-400 to-pink-600 opacity-50 group-hover:opacity-100 transition-opacity" />
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-purple-500/10 text-purple-400 flex items-center justify-center text-sm border border-purple-500/20">2</span>
            Opportunity Details
          </h2>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-200">Full Description <span className="text-red-400">*</span></label>
              <textarea 
                rows={4}
                placeholder="Describe what the opportunity is about..."
                value={formData.description}
                onChange={e => { setFormData({...formData, description: e.target.value}); if (errors.description) setErrors({...errors, description: null}); }}
                className={`${inputBaseClass} resize-none custom-scrollbar`}
              />
              {errors.description && <p className="text-xs text-red-400 flex items-center gap-1"><FiAlertCircle /> {errors.description}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-dark-200">Eligibility Criteria</label>
                <textarea 
                  rows={3}
                  placeholder="e.g. Currently enrolled University students..."
                  value={formData.eligibility}
                  onChange={e => setFormData({...formData, eligibility: e.target.value})}
                  className={`${inputBaseClass} resize-none custom-scrollbar`}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-dark-200">Benefits / Perks</label>
                <textarea 
                  rows={3}
                  placeholder="e.g. $5k Stipend, Mentorship, Free Travel..."
                  value={formData.benefits}
                  onChange={e => setFormData({...formData, benefits: e.target.value})}
                  className={`${inputBaseClass} resize-none custom-scrollbar`}
                />
              </div>
            </div>

            {/* Custom Multi-select for Skills */}
            <MultiSelectInput 
              label="Required Skills"
              placeholder="e.g. React, Python, Data Science (Press Enter)"
              tags={formData.skills}
              setTags={(newSkills) => setFormData({...formData, skills: newSkills})}
            />

          </div>
        </motion.div>

        {/* SECTION 3: Application Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-strong rounded-3xl p-6 md:p-8 border border-white/5 shadow-2xl relative overflow-hidden group"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-emerald-400 to-teal-600 opacity-50 group-hover:opacity-100 transition-opacity" />
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-sm border border-emerald-500/20">3</span>
            Application Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-200">Application Deadline <span className="text-red-400">*</span></label>
              <input 
                type="date" 
                value={formData.deadline}
                onChange={e => { setFormData({...formData, deadline: e.target.value}); if (errors.deadline) setErrors({...errors, deadline: null}); }}
                className={`${inputBaseClass} [color-scheme:dark] ${errors.deadline ? errorClass : ''}`}
              />
              {errors.deadline && <p className="text-xs text-red-400 flex items-center gap-1"><FiAlertCircle /> {errors.deadline}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-dark-200">Official Link <span className="text-red-400">*</span></label>
              <input 
                type="url" 
                placeholder="https://company.com/apply"
                value={formData.link}
                onChange={e => { setFormData({...formData, link: e.target.value}); if (errors.link) setErrors({...errors, link: null}); }}
                className={`${inputBaseClass} ${errors.link ? errorClass : ''}`}
              />
              {errors.link && <p className="text-xs text-red-400 flex items-center gap-1"><FiAlertCircle /> {errors.link}</p>}
            </div>
            
            <div className="md:col-span-2">
              <MultiSelectInput 
                label="General Tags (Optional)"
                placeholder="e.g. Remote-First, Equity, Urgent (Press Enter)"
                tags={formData.tags}
                setTags={(newTags) => setFormData({...formData, tags: newTags})}
              />
            </div>
          </div>
        </motion.div>

        {/* Form Actions */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col-reverse md:flex-row items-center justify-end gap-4 pt-6"
        >
          <button 
            type="button"
            onClick={handleSaveDraft}
            className="w-full md:w-auto px-6 py-3 rounded-xl font-bold bg-white/5 text-white hover:bg-white/10 transition-colors border border-white/10 flex items-center justify-center gap-2"
          >
            <FiSave className="w-5 h-5" /> Save Draft
          </button>
          
          <button 
            type="button"
            onClick={() => setIsPreviewOpen(true)}
            className="w-full md:w-auto px-6 py-3 rounded-xl font-bold bg-dark-800 text-white hover:bg-dark-700 transition-colors border border-white/10 flex items-center justify-center gap-2"
          >
            <FiEye className="w-5 h-5" /> Preview Card
          </button>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full md:w-auto btn-primary py-3 px-8 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <FiLoader className="w-5 h-5 animate-spin" />
            ) : (
              <FiCheck className="w-5 h-5" />
            )}
            {isSubmitting ? 'Sumitting...' : 'Submit Opportunity'}
          </button>
        </motion.div>

      </form>

      {/* Live Preview Modal overlay */}
      <PreviewModal 
        isOpen={isPreviewOpen} 
        onClose={() => setIsPreviewOpen(false)} 
        formData={formData} 
      />
    </>
  );
};

export default SubmitForm;
