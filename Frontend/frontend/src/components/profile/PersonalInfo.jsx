import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiPhone, FiBook, FiAward, FiCheck } from 'react-icons/fi';

const InputField = ({ icon: Icon, label, type = "text", value, onChange, placeholder }) => (
  <div className="space-y-1.5">
    <label className="text-sm font-medium text-dark-300 ml-1">{label}</label>
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-primary-500 text-dark-400">
        <Icon className="w-5 h-5" />
      </div>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full pl-12 pr-4 py-3 bg-dark-900 border border-white/10 rounded-xl text-white placeholder-dark-500 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all shadow-inner"
      />
    </div>
  </div>
);

const PersonalInfo = ({ user, onSave }) => {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    education: user?.education || '',
    college: user?.college || ''
  });
  
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        education: user.education || '',
        college: user.college || ''
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSave(formData);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass rounded-[2rem] p-6 sm:p-8 space-y-6">
      
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-xl font-bold text-white">Personal Information</h2>
          <p className="text-sm text-dark-300 mt-1">Update your core identity details.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField 
          icon={FiUser} 
          label="Full Name" 
          value={formData.name} 
          onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
        />
        <InputField 
          icon={FiMail} 
          label="Email Address" 
          type="email"
          value={formData.email} 
          onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
        />
        <InputField 
          icon={FiPhone} 
          label="Phone Number" 
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={formData.phone} 
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
        />
        <InputField 
          icon={FiAward} 
          label="Education Level" 
          placeholder="e.g. Bachelor of Science"
          value={formData.education} 
          onChange={(e) => setFormData({ ...formData, education: e.target.value })} 
        />
        <div className="md:col-span-2">
          <InputField 
            icon={FiBook} 
            label="College/University" 
            placeholder="Stanford University"
            value={formData.college} 
            onChange={(e) => setFormData({ ...formData, college: e.target.value })} 
          />
        </div>
      </div>

      <div className="pt-2 flex justify-end">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={isSaving}
          className={`px-6 py-2.5 rounded-xl text-sm font-semibold text-white shadow-lg transition-all flex items-center justify-center gap-2 min-w-[140px]
            ${isSaved 
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-emerald-500/20' 
              : 'bg-primary-600 hover:bg-primary-500 shadow-primary-500/25'
            }
          `}
        >
          {isSaving ? (
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : isSaved ? (
            <><FiCheck className="w-5 h-5" /> Saved!</>
          ) : (
            'Save Changes'
          )}
        </motion.button>
      </div>

    </form>
  );
};

export default PersonalInfo;
