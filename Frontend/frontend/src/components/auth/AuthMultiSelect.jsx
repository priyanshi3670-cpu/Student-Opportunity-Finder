import { useState, KeyboardEvent } from 'react';
import { FiX } from 'react-icons/fi';

const AuthMultiSelect = ({ label, placeholder, tags, setTags, error }) => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const newTag = inputValue.trim();
      
      if (newTag && !tags.includes(newTag)) {
        setTags([...tags, newTag]);
      }
      setInputValue('');
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-dark-200">{label}</label>
      
      <div className={`bg-dark-900 border ${error ? 'border-red-500/50 focus-within:border-red-500 focus-within:ring-red-500' : 'border-white/10 focus-within:border-primary-500 focus-within:ring-primary-500'} rounded-xl p-2 min-h-[46px] flex flex-wrap gap-2 items-center transition-all focus-within:ring-1`}>
        
        {tags.map((tag) => (
          <span 
            key={tag} 
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary-500/10 border border-primary-500/20 text-xs font-medium text-primary-200 shadow-sm"
          >
            {tag}
            <button 
              type="button" 
              onClick={() => removeTag(tag)}
              className="text-primary-400 hover:text-white transition-colors"
            >
              <FiX className="w-3 h-3" />
            </button>
          </span>
        ))}
        
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={tags.length === 0 ? placeholder : ''}
          className="flex-1 min-w-[120px] bg-transparent border-none outline-none text-white text-sm placeholder-dark-500 py-1"
        />
      </div>
      {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
      {!error && <p className="text-xs text-dark-400 mt-1.5 hidden sm:block">Press Enter to add.</p>}
    </div>
  );
};

export default AuthMultiSelect;
