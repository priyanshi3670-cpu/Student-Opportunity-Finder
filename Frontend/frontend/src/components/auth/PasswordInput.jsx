import { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

const PasswordInput = ({ label, value, onChange, error, showStrengthMeter = false }) => {
  const [showPassword, setShowPassword] = useState(false);

  // Calculate password strength (0-3 scale)
  const calculateStrength = (pwd) => {
    let strength = 0;
    if (pwd.length > 5) strength += 1;
    if (pwd.match(/[A-Z]/) && pwd.match(/[a-z]/)) strength += 1;
    if (pwd.match(/[^a-zA-Z\d]/) || pwd.match(/[\d]/)) strength += 1;
    return strength;
  };

  const strength = calculateStrength(value);

  // Map strength to colors and labels
  const getStrengthProps = () => {
    switch (strength) {
      case 0: return { color: 'bg-dark-600', label: '' };
      case 1: return { color: 'bg-rose-500', label: 'Weak' };
      case 2: return { color: 'bg-amber-400', label: 'Fair' };
      case 3: return { color: 'bg-emerald-500', label: 'Strong' };
      default: return { color: 'bg-dark-600', label: '' };
    }
  };

  const { color, label: strengthLabel } = getStrengthProps();

  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-dark-200">{label}</label>
      
      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          className={`w-full bg-dark-900 border ${error ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-primary-500 focus:ring-primary-500'} rounded-xl px-4 py-3 pr-10 text-white placeholder-dark-500 focus:outline-none focus:ring-1 transition-all`}
          placeholder="••••••••"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-white transition-colors p-1"
        >
          {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
        </button>
      </div>

      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}

      {showStrengthMeter && value.length > 0 && !error && (
        <div className="pt-1.5">
          <div className="flex gap-1.5 h-1">
            <div className={`flex-1 rounded-full transition-colors duration-300 ${strength >= 1 ? color : 'bg-dark-700'}`} />
            <div className={`flex-1 rounded-full transition-colors duration-300 ${strength >= 2 ? color : 'bg-dark-700'}`} />
            <div className={`flex-1 rounded-full transition-colors duration-300 ${strength >= 3 ? color : 'bg-dark-700'}`} />
          </div>
          <p className={`text-right text-[10px] mt-1 font-medium bg-clip-text text-transparent bg-gradient-to-r ${color.replace('bg-', 'from-').replace('bg-', 'to-')} ${color === 'bg-emerald-500' ? 'from-emerald-400 to-teal-400' : color === 'bg-amber-400' ? 'from-amber-400 to-orange-400' : 'from-rose-400 to-red-400'}`}>
            {strengthLabel}
          </p>
        </div>
      )}
    </div>
  );
};

export default PasswordInput;
