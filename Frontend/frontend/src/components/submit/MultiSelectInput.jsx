import { useState, KeyboardEvent } from 'react';
import { FiX } from 'react-icons/fi';

const MultiSelectInput = ({ label, placeholder, tags, setTags }) => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const newTag = inputValue.trim();
      
      // Prevent empty or duplicate tags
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
    <div className="space-y-2">
      <label className="text-sm font-medium text-dark-200">{label}</label>
      
      <div className="bg-dark-900 border border-white/10 rounded-xl p-2 min-h-[46px] flex flex-wrap gap-2 items-center focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500 transition-all">
        
        {tags.map((tag) => (
          <span 
            key={tag} 
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-white shadow-sm"
          >
            {tag}
            <button 
              type="button" 
              onClick={() => removeTag(tag)}
              className="text-dark-400 hover:text-white transition-colors"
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
      <p className="text-xs text-dark-400">Press Enter to add.</p>
    </div>
  );
};

export default MultiSelectInput;
