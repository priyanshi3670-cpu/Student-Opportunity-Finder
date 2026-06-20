import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiUser, FiLoader, FiCheckCircle } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import PasswordInput from './PasswordInput';
import AuthMultiSelect from './AuthMultiSelect';
import SocialLoginButtons from './SocialLoginButtons';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const SignupForm = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student', // 'student' or 'employer'
    education: '',
    skills: [],
    interests: [],
    termsAccepted: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Simple validation logic
  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!formData.name.trim()) newErrors.name = 'Full Name is required.';
    if (!formData.email.trim() || !emailRegex.test(formData.email)) newErrors.email = 'Valid email is required.';
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters.';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';
    if (!formData.termsAccepted) newErrors.termsAccepted = 'You must accept the terms.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrors({});
    
    try {
      // Send fields. If role is employer, we omit student fields
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        skills: formData.role === 'student' ? formData.skills : []
      };

      const response = await api.post('/auth/register', payload);

      // Save user details globally
      login(response.data);
      
      setIsSuccess(true);
      
      // Auto redirect to dashboard after 2 seconds
      setTimeout(() => {
        if (response.data.role === 'employer') {
          navigate('/employer');
        } else {
          navigate('/dashboard');
        }
      }, 2000);

    } catch (err) {
      console.error(err);
      setErrors({
        general: err.response?.data?.message || 'Registration failed. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = "w-full bg-dark-900 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all";
  const errorInputClass = "border-red-500/50 focus:border-red-500 focus:ring-red-500";

  // If successfully signed up, show a beautiful transition
  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-8 text-center"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-emerald-500/20 blur-[80px] rounded-full" />
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mb-6 relative z-10"
        >
          <FiCheckCircle className="w-10 h-10 text-emerald-400" />
        </motion.div>
        <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Account Created!</h3>
        <p className="text-dark-300 relative z-10">Redirecting to your dashboard...</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {errors.general && (
        <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-semibold rounded-xl text-center">
          {errors.general}
        </div>
      )}
      
      {/* Basic Information */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-primary-400 tracking-wider uppercase mb-2">Basic Info</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-sm font-medium text-dark-200">I am joining as a *</label>
            <select 
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all appearance-none"
            >
              <option value="student">Student (Explore Opportunities)</option>
              <option value="employer">Employer / Recruiter (Post Opportunities)</option>
            </select>
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-sm font-medium text-dark-200">Full Name</label>
            <div className="relative">
              <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400" />
              <input 
                type="text" 
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => { setFormData({...formData, name: e.target.value}); if (errors.name) setErrors({...errors, name: null}); }}
                className={`${inputClass} ${errors.name ? errorInputClass : ''}`}
              />
            </div>
            {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-sm font-medium text-dark-200">Email Address</label>
            <div className="relative">
              <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400" />
              <input 
                type="email" 
                placeholder="john@university.edu"
                value={formData.email}
                onChange={(e) => { setFormData({...formData, email: e.target.value}); if (errors.email) setErrors({...errors, email: null}); }}
                className={`${inputClass} ${errors.email ? errorInputClass : ''}`}
              />
            </div>
            {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
          </div>

          <PasswordInput 
            label="Password"
            value={formData.password}
            onChange={(e) => { setFormData({...formData, password: e.target.value}); if (errors.password) setErrors({...errors, password: null}); }}
            error={errors.password}
            showStrengthMeter={true}
          />

          <PasswordInput 
            label="Confirm Password"
            value={formData.confirmPassword}
            onChange={(e) => { setFormData({...formData, confirmPassword: e.target.value}); if (errors.confirmPassword) setErrors({...errors, confirmPassword: null}); }}
            error={errors.confirmPassword}
            showStrengthMeter={false}
          />
        </div>
      </div>

      {formData.role === 'student' && (
        <>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-6" />

          {/* Profile Details */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-fuchsia-400 tracking-wider uppercase mb-2">Profile Details</h3>
            
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-dark-200">Education Level</label>
                <select 
                  value={formData.education}
                  onChange={(e) => setFormData({...formData, education: e.target.value})}
                  className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all appearance-none"
                >
                  <option value="" disabled className="text-dark-500">Select your current level</option>
                  <option value="High School">High School</option>
                  <option value="Undergraduate">Undergraduate</option>
                  <option value="Postgraduate">Postgraduate</option>
                </select>
              </div>

              <AuthMultiSelect 
                label="Key Skills"
                placeholder="e.g. React, Python, Marketing"
                tags={formData.skills}
                setTags={(newTags) => setFormData({...formData, skills: newTags})}
              />

              <AuthMultiSelect 
                label="Opportunty Interests"
                placeholder="e.g. Internships, Hackathons"
                tags={formData.interests}
                setTags={(newTags) => setFormData({...formData, interests: newTags})}
              />
            </div>
          </div>
        </>
      )}

      {/* Action Area */}
      <div className="pt-4 space-y-6">
        <div className="flex items-start gap-3">
          <div className="flex items-center h-5 mt-0.5">
            <input 
              id="terms" 
              type="checkbox" 
              checked={formData.termsAccepted}
              onChange={(e) => { setFormData({...formData, termsAccepted: e.target.checked}); if (errors.termsAccepted) setErrors({...errors, termsAccepted: null}); }}
              className={`w-4 h-4 rounded border-white/20 bg-dark-900 text-primary-500 focus:ring-primary-500 focus:ring-offset-dark-950 transition-colors ${errors.termsAccepted ? 'border-red-500' : ''}`}
            />
          </div>
          <label htmlFor="terms" className="text-sm text-dark-300">
            I agree to the <a href="#" className="text-primary-400 hover:text-primary-300 underline underline-offset-2">Terms & Conditions</a> and <a href="#" className="text-primary-400 hover:text-primary-300 underline underline-offset-2">Privacy Policy</a>.
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-primary-600 to-fuchsia-600 hover:from-primary-500 hover:to-fuchsia-500 shadow-lg shadow-primary-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <FiLoader className="w-5 h-5 animate-spin" />
          ) : (
            'Create Account'
          )}
        </button>

        <SocialLoginButtons />

        <p className="text-center text-sm text-dark-300">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-400 font-semibold hover:text-primary-300 transition-colors">
            Log in instead
          </Link>
        </p>
      </div>

    </form>
  );
};

export default SignupForm;
