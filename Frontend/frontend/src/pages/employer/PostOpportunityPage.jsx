import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiInfo, FiZap, FiEye, FiSave, FiUploadCloud } from 'react-icons/fi';
import TagInput from '../../components/employer/TagInput';
import PreviewModal from '../../components/employer/PreviewModal';
import api from '../../services/api';

const FormSection = ({ title, description, children }) => (
  <div className="space-y-6 pt-8 mt-8 border-t border-white/5 first:border-0 first:mt-0 first:pt-0">
    <div>
      <h2 className="text-xl font-bold text-white mb-1">{title}</h2>
      {description && <p className="text-sm text-dark-400">{description}</p>}
    </div>
    {children}
  </div>
);

const PostOpportunityPage = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isDrafting, setIsDrafting] = useState(false);

  // Form State Structure
  const [formData, setFormData] = useState({
    title: '',
    organization: 'Acme Corp', // Mock auto-filled
    type: 'Internship',
    description: '',
    responsibilities: '',
    eligibility: '',
    skills: [],
    experienceLevel: 'Beginner',
    location: '',
    mode: 'Remote',
    startDate: '',
    duration: '',
    deadline: '',
    stipend: '',
    perks: [],
    applyLink: '',
    internalApply: true,
    tags: []
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSaveDraft = (e) => {
    e.preventDefault();
    setIsDrafting(true);
    setTimeout(() => setIsDrafting(false), 1500);
    // Draft logic here
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        type: formData.type.toLowerCase(),
        location: formData.mode === 'Remote' ? 'Remote' : (formData.location || 'Hybrid'),
        deadline: formData.deadline || null,
        requirements: (formData.eligibility || '') + '\n' + (formData.responsibilities || ''),
        stipend: formData.stipend || 'Unpaid',
        category: formData.type,
        skills: formData.skills
      };

      await api.post('/opportunities', payload);
      
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Reset form
      setFormData(prev => ({
        ...prev,
        title: '',
        description: '',
        responsibilities: '',
        eligibility: '',
        skills: [],
        location: '',
        startDate: '',
        duration: '',
        deadline: '',
        stipend: '',
        perks: [],
        applyLink: '',
        tags: []
      }));

      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Failed to post opportunity.');
    }
  };

  const autoFillAI = () => {
    // Mock AI filling basic boilerplate
    setFormData(prev => ({
      ...prev,
      description: 'We are looking for a highly motivated individual to join our fast-paced remote team. You will work alongside senior engineers to design and implement new features, scale backend architecture, and improve our core UI components.',
      responsibilities: '- Develop and maintain React applications\n- Collaborate with UX designers\n- Write clean, maintainable, and tested code',
      eligibility: '- Currently pursuing a degree in CS or related field\n- Strong understanding of JavaScript/TypeScript\n- Experience with React and Tailwind CSS',
    }));
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] isolate pb-20">
      
      {/* Background gradients */}
      <div className="absolute inset-0 bg-dark-950 -z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary-900/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="p-6 sm:p-10 max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-4xl font-extrabold text-white mb-2 tracking-tight drop-shadow-lg"
            >
              Post a New <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Opportunity 🚀</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-dark-300 max-w-2xl"
            >
              Create internships, scholarships, hackathons, and reach thousands of top-tier students on the platform.
            </motion.p>
          </div>
          <div className="flex gap-3 shrink-0">
             <button onClick={autoFillAI} className="px-4 py-2 glass rounded-xl text-sm font-bold text-amber-400 border border-amber-500/20 hover:bg-amber-500/10 transition-colors flex items-center gap-2 shadow-lg shadow-amber-500/5">
                <FiZap className="w-4 h-4" /> AI Auto-Fill
             </button>
             <button onClick={() => setIsPreviewOpen(true)} className="px-4 py-2 glass rounded-xl text-sm font-bold text-white hover:bg-white/10 transition-colors flex items-center gap-2">
                <FiEye className="w-4 h-4" /> Preview
             </button>
          </div>
        </div>

        {/* Success Message */}
        <AnimatePresence>
          {isSubmitted && (
            <motion.div 
               initial={{ opacity: 0, height: 0, y: -20 }}
               animate={{ opacity: 1, height: 'auto', y: 0 }}
               exit={{ opacity: 0, height: 0, y: -20 }}
               className="mb-8 overflow-hidden"
            >
               <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-start gap-3 shadow-lg shadow-emerald-500/10">
                 <FiCheck className="w-6 h-6 text-emerald-400 mt-0.5" />
                 <div>
                    <h3 className="text-base font-bold text-emerald-400">Opportunity Submitted Successfully</h3>
                    <p className="text-sm text-emerald-500/80 mt-1">Your listing "{formData.title || 'Untitled'}" has been sent for admin review. It will be live on the Explore Page once approved.</p>
                 </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Status Indicator */}
        <div className="flex items-center gap-3 mb-6 p-4 glass-strong rounded-2xl border border-white/5">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500/10 text-amber-400">
             <FiInfo className="w-4 h-4" />
          </div>
          <p className="text-sm text-dark-300">
             <strong>Draft Mode:</strong> Your changes are automatically saved locally. <span className="text-amber-400">Status: Pending Approval upon submission.</span>
          </p>
        </div>

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="glass-strong rounded-3xl p-6 sm:p-10 border border-white/5 shadow-2xl relative">
          
          {/* Section 1: Basic Information */}
          <FormSection title="1. Basic Information" description="The core details of your opportunity.">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold text-dark-300">Opportunity Title *</label>
                <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="e.g. Senior Software Engineering Intern (Summer 2027)" className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors shadow-inner" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300">Organization Name *</label>
                <input type="text" name="organization" value={formData.organization} disabled className="w-full bg-dark-900/50 border border-white/5 rounded-xl px-4 py-3 text-dark-400 cursor-not-allowed" />
                <p className="text-xs text-dark-500 mt-1">Managed via your Company Profile settings.</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300">Opportunity Type *</label>
                <select name="type" value={formData.type} onChange={handleChange} required className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors appearance-none shadow-inner">
                   <option>Internship</option>
                   <option>Scholarship</option>
                   <option>Fellowship</option>
                   <option>Hackathon</option>
                   <option>Competition</option>
                   <option>Job</option>
                   <option>Research</option>
                </select>
              </div>
            </div>
          </FormSection>

          {/* Section 2: Description Section */}
          <FormSection title="2. Description & Details" description="Provide a clear and compelling overview.">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300 flex items-center justify-between">
                   Detailed Description *
                   <span className="text-xs text-dark-500">Supports Markdown</span>
                </label>
                <textarea name="description" value={formData.description} onChange={handleChange} required rows="5" placeholder="Write a compelling description..." className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors resize-y shadow-inner"></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                   <label className="text-sm font-semibold text-dark-300">Roles & Responsibilities</label>
                   <textarea name="responsibilities" value={formData.responsibilities} onChange={handleChange} rows="4" placeholder="- Responsibility 1&#10;- Responsibility 2" className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors shadow-inner"></textarea>
                 </div>
                 <div className="space-y-2">
                   <label className="text-sm font-semibold text-dark-300">Eligibility Criteria</label>
                   <textarea name="eligibility" value={formData.eligibility} onChange={handleChange} rows="4" placeholder="- Requirement A&#10;- Requirement B" className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors shadow-inner"></textarea>
                 </div>
              </div>
            </div>
          </FormSection>

          {/* Section 3: Skills & Requirements */}
          <FormSection title="3. Skills & Requirements" description="Define the required technical and soft skills.">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300">Skills Required *</label>
                <TagInput tags={formData.skills} setTags={(t) => setFormData(prev => ({...prev, skills: t}))} placeholder="E.g. React, Python, UI Design" />
                <p className="text-xs text-dark-500">Press Enter or comma to add a skill.</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300">Experience Level *</label>
                <select name="experienceLevel" value={formData.experienceLevel} onChange={handleChange} required className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors appearance-none shadow-inner">
                   <option>Beginner</option>
                   <option>Intermediate</option>
                   <option>Advanced</option>
                   <option>Student</option>
                   <option>Undergraduate</option>
                   <option>All Levels</option>
                </select>
              </div>
            </div>
          </FormSection>

          {/* Section 4: Location & Mode */}
          <FormSection title="4. Location & Mode" description="Where and how will this opportunity take place?">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300">Work Mode *</label>
                <div className="grid grid-cols-3 gap-3">
                   {['Remote', 'Hybrid', 'Onsite'].map(mode => (
                      <label key={mode} className={`cursor-pointer rounded-xl border text-center py-2.5 text-sm font-medium transition-all ${formData.mode === mode ? 'bg-primary-500/20 border-primary-500 text-primary-400 shadow-inner' : 'bg-dark-900 border-white/10 text-dark-300 hover:bg-white/5 hover:text-white'}`}>
                         <input type="radio" name="mode" value={mode} checked={formData.mode === mode} onChange={handleChange} className="hidden" />
                         {mode}
                      </label>
                   ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300">Location (City, Country)</label>
                <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="e.g. San Francisco, CA (or leave blank if fully remote)" disabled={formData.mode === 'Remote'} className={`w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors shadow-inner ${formData.mode === 'Remote' ? 'opacity-50 cursor-not-allowed' : ''}`} />
              </div>
            </div>
          </FormSection>

          {/* Section 5: Duration & Deadline */}
          <FormSection title="5. Timing Details" description="Set timelines for the role and application window.">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300">Application Deadline *</label>
                <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} required className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors shadow-inner" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300">Start Date (Optional)</label>
                <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors shadow-inner" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300">Duration</label>
                <input type="text" name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g. 12 Weeks, 6 Months" className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors shadow-inner" />
              </div>
            </div>
          </FormSection>

          {/* Section 6: Compensation */}
          <FormSection title="6. Compensation & Benefits" description="Specify what candidates receive.">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300">Stipend / Salary / Prize</label>
                <input type="text" name="stipend" value={formData.stipend} onChange={handleChange} placeholder="e.g. $40/hr, Fully Funded, Unpaid" className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors shadow-inner" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300">Additional Perks</label>
                <TagInput tags={formData.perks} setTags={(t) => setFormData(prev => ({...prev, perks: t}))} placeholder="E.g. Certificate, Free Swag, PPO" />
              </div>
            </div>
          </FormSection>

          {/* Section 7: Application Details */}
          <FormSection title="7. Application Routing" description="How should candidates apply?">
            <div className="glass p-5 rounded-2xl border border-white/5 space-y-4">
               <label className="flex items-start gap-4 cursor-pointer group">
                  <div className="pt-0.5">
                    <input type="checkbox" name="internalApply" checked={formData.internalApply} onChange={handleChange} className="w-5 h-5 rounded border-white/20 text-primary-500 focus:ring-primary-500 focus:ring-offset-dark-900 bg-dark-900" />
                  </div>
                  <div>
                     <h4 className="text-sm font-bold text-white mb-1">Use Internal Tracking System</h4>
                     <p className="text-xs text-dark-400">Candidates apply directly on the platform. Manage resumes and statuses via your Manage Opportunities tab.</p>
                  </div>
               </label>
               
               <div className={`transition-all overflow-hidden ${formData.internalApply ? 'h-0 opacity-0' : 'h-auto opacity-100 pt-4 border-t border-white/5'}`}>
                 <div className="space-y-2">
                   <label className="text-sm font-semibold text-dark-300">External Application Link</label>
                   <input type="url" name="applyLink" value={formData.applyLink} onChange={handleChange} required={!formData.internalApply} placeholder="https://careers.yourcompany.com/..." className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors shadow-inner" />
                 </div>
               </div>
            </div>
          </FormSection>

          {/* Section 8 & 9: Tags & Media */}
          <FormSection title="8. Final Touches" description="Branding and search optimization.">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300">Search Tags (Max 5)</label>
                <TagInput tags={formData.tags} setTags={(t) => setFormData(prev => ({...prev, tags: t}))} maxTags={5} placeholder="e.g. #Hiring #Tech" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-dark-300">Banner Image (Optional)</label>
                <div className="border-2 border-dashed border-white/10 rounded-xl p-6 text-center hover:bg-white/5 hover:border-primary-500/50 transition-colors cursor-pointer group">
                   <FiUploadCloud className="w-8 h-8 text-dark-400 mx-auto mb-2 group-hover:text-primary-400 transition-colors" />
                   <p className="text-sm text-dark-300 mb-1">Click to upload banner</p>
                   <p className="text-xs text-dark-500">PNG, JPG up to 5MB</p>
                </div>
              </div>
            </div>
          </FormSection>

          {/* Sticky Actions Footer */}
          <div className="sticky bottom-0 left-0 right-0 p-6 glass border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 -mx-6 sm:-mx-10 -mb-6 sm:-mb-10 rounded-b-3xl">
             <button type="button" onClick={handleSaveDraft} disabled={isDrafting} className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-bold text-dark-300 hover:text-white glass border border-white/5 transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
                {isDrafting ? <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"/> : <FiSave className="w-4 h-4" />}
                {isDrafting ? 'Saving...' : 'Save as Draft'}
             </button>
             
             <div className="w-full sm:w-auto flex gap-3">
               <button type="button" onClick={() => setIsPreviewOpen(true)} className="flex-1 sm:flex-none px-6 py-3 rounded-xl text-sm font-bold text-white bg-dark-800 hover:bg-dark-700 transition-colors shadow-lg">
                  Preview 
               </button>
               <button type="submit" className="flex-1 sm:flex-none px-8 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-primary-600 to-accent-600 hover:shadow-lg hover:shadow-primary-500/25 active:scale-95 transition-all">
                  Submit for Approval
               </button>
             </div>
          </div>

        </form>

      </div>

      <PreviewModal isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} formData={formData} />
      
    </div>
  );
};

export default PostOpportunityPage;
