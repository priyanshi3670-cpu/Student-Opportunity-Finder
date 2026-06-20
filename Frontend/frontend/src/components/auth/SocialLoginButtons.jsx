import { motion } from 'framer-motion';
import { FcGoogle } from 'react-icons/fc';
import { FaGithub } from 'react-icons/fa';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const SocialLoginButtons = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSocialLogin = async (provider) => {
    const defaultEmail = provider === 'Google' ? 'priyanshi@gmail.com' : 'priyanshi@github.com';
    const email = window.prompt(`Connect through ${provider}. Enter your email to proceed:`, defaultEmail);
    
    if (!email) return;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    try {
      const response = await api.post('/auth/social-login', {
        name: email.split('@')[0],
        email,
        provider
      });

      login(response.data);
      
      // Navigate to dashboard
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert('Social authentication failed.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative flex items-center py-2">
        <div className="flex-grow border-t border-white/10"></div>
        <span className="flex-shrink-0 mx-4 text-xs font-medium text-dark-400">or continue with</span>
        <div className="flex-grow border-t border-white/10"></div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => handleSocialLogin('Google')}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors"
        >
          <FcGoogle className="w-5 h-5" />
          Google
        </motion.button>

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={() => handleSocialLogin('GitHub')}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors"
        >
          <FaGithub className="w-5 h-5" />
          GitHub
        </motion.button>
      </div>
    </div>
  );
};

export default SocialLoginButtons;
