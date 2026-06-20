import { useState } from 'react';
import { FiX } from 'react-icons/fi';

const TagInput = ({ tags, setTags, placeholder = "Type and press Enter", maxTags = 10 }) => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const newTag = inputValue.trim();
      
      if (newTag && !tags.includes(newTag) && tags.length < maxTags) {
        setTags([...tags, newTag]);
        setInputValue('');
      }
    } else if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
      // Remove last tag if backspace is pressed on empty input
      setTags(tags.slice(0, -1));
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div className="w-full bg-dark-900 border border-white/10 rounded-xl p-2 focus-within:border-primary-500 transition-colors flex flex-wrap gap-2">
      {tags.map((tag, index) => (
        <span 
          key={index} 
          className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-md text-sm text-white"
        >
          {tag}
          <button 
            type="button" 
            onClick={() => removeTag(tag)}
            className="text-dark-400 hover:text-white transition-colors"
          >
            <FiX className="w-3.5 h-3.5" />
          </button>
        </span>
      ))}
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={tags.length < maxTags ? placeholder : `Max ${maxTags} tags reached`}
        disabled={tags.length >= maxTags}
        className="flex-1 min-w-[120px] bg-transparent outline-none text-white text-sm py-1 px-2 placeholder-dark-500"
      />
    </div>
  );
};

export default TagInput;
