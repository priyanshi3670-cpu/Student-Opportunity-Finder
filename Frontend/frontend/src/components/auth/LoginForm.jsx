import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLoader, FiCheckCircle } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import PasswordInput from './PasswordInput';
import SocialLoginButtons from './SocialLoginButtons';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const LoginForm = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Validation logic
  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!formData.email.trim() || !emailRegex.test(formData.email)) newErrors.email = 'Valid email is required.';
    if (!formData.password) newErrors.password = 'Password is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrors({});
    
    try {
      const response = await api.post('/auth/login', {
        email: formData.email,
        password: formData.password
      });

      // Save user details globally
      login(response.data);
      
      setIsSuccess(true);
      
      // Auto redirect based on user role
      setTimeout(() => {
        if (response.data.role === 'employer') {
          navigate('/employer');
        } else {
          navigate('/dashboard');
        }
      }, 1500);

    } catch (err) {
      console.error(err);
      setErrors({
        general: err.response?.data?.message || 'Login failed. Please verify credentials.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = "w-full bg-dark-900 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all";
  const errorInputClass = "border-red-500/50 focus:border-red-500 focus:ring-red-500";

  // If successfully logged in
  if (isSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-6 text-center"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary-500/20 blur-[80px] rounded-full" />
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="w-20 h-20 bg-primary-500/10 border border-primary-500/20 rounded-full flex items-center justify-center mb-6 relative z-10"
        >
          <FiCheckCircle className="w-10 h-10 text-primary-400" />
        </motion.div>
        <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Authenticated!</h3>
        <p className="text-dark-300 relative z-10">Taking you to your dashboard...</p>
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
      
      {/* Inputs */}
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-dark-200">Email Address</label>
          <div className="relative">
            <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400" />
            <input 
              type="text" 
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
          showStrengthMeter={false} // Disabled for login
        />
      </div>

      {/* Forgot Password & Remember Me */}
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-2">
          <input 
            id="remember" 
            type="checkbox" 
            checked={formData.rememberMe}
            onChange={(e) => setFormData({...formData, rememberMe: e.target.checked})}
            className="w-4 h-4 rounded border-white/20 bg-dark-900 text-primary-500 focus:ring-primary-500 focus:ring-offset-dark-950 transition-colors"
          />
          <label htmlFor="remember" className="text-sm text-dark-300">
            Remember me
          </label>
        </div>
        
        <a href="#" className="text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors">
          Forgot Password?
        </a>
      </div>

      {/* Action Area */}
      <div className="pt-2 space-y-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-primary-600 to-blue-600 hover:from-primary-500 hover:to-blue-500 shadow-lg shadow-primary-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <FiLoader className="w-5 h-5 animate-spin" />
          ) : (
            'Log In'
          )}
        </button>

        <SocialLoginButtons />

        <p className="text-center text-sm text-dark-300">
          Don't have an account?{' '}
          <Link to="/signup" className="text-primary-400 font-semibold hover:text-primary-300 transition-colors">
            Sign up now
          </Link>
        </p>
      </div>

    </form>
  );
};

export default LoginForm;
