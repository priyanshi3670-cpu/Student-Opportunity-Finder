import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiPlus, FiTerminal, FiStar } from 'react-icons/fi';

const PRESET_INTERESTS = [
  'Internship', 'Scholarship', 'Hackathon', 'Research', 'Fellowship'
];

const SkillsInterests = ({ user, onUpdate }) => {
  const [skills, setSkills] = useState(user?.skills || []);
  const [newSkill, setNewSkill] = useState('');
  const [interests, setInterests] = useState(user?.interests || []);

  useEffect(() => {
    if (user) {
      if (user.skills) setSkills(user.skills);
      if (user.interests) setInterests(user.interests);
    }
  }, [user]);

  // Handle Skills
  const handleAddSkill = (e) => {
    e.preventDefault();
    const trimmed = newSkill.trim();
    if (trimmed && !skills.includes(trimmed)) {
      setSkills([...skills, trimmed]);
      setNewSkill('');
      // Simulate upstream sync
      if(onUpdate) onUpdate({ skills: [...skills, trimmed], interests });
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    const updated = skills.filter(s => s !== skillToRemove);
    setSkills(updated);
    if(onUpdate) onUpdate({ skills: updated, interests });
  };

  // Handle Interests
  const toggleInterest = (interest) => {
    const isSelected = interests.includes(interest);
    const updated = isSelected 
      ? interests.filter(i => i !== interest)
      : [...interests, interest];
      
    setInterests(updated);
    if(onUpdate) onUpdate({ skills, interests: updated });
  };

  return (
    <div className="glass rounded-[2rem] p-6 sm:p-8 space-y-8">
      
      {/* Skills Section */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <FiTerminal className="w-5 h-5 text-primary-400" />
          <h2 className="text-xl font-bold text-white">Technical Skills</h2>
        </div>
        
        {/* Skill Input Form */}
        <form onSubmit={handleAddSkill} className="flex gap-3 mb-4">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            placeholder="e.g. Next.js, Data Analysis, Marketing..."
            className="flex-1 bg-dark-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-dark-500 outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all shadow-inner"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={!newSkill.trim()}
            className="px-4 py-2.5 bg-primary-600 hover:bg-primary-500 disabled:bg-dark-800 disabled:text-dark-500 text-white rounded-xl text-sm font-semibold transition-all flex items-center justify-center shadow-lg shadow-primary-500/20 disabled:shadow-none"
          >
            <FiPlus className="w-5 h-5" />
          </motion.button>
        </form>

        {/* Skill Tags */}
        <div className="flex flex-wrap gap-2">
          <AnimatePresence>
            {skills.map((skill) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="group flex items-center gap-1.5 px-3 py-1.5 bg-dark-800 border border-white/10 rounded-lg text-sm text-dark-200"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  className="p-0.5 rounded-full hover:bg-rose-500/20 hover:text-rose-400 text-dark-400 transition-colors"
                >
                  <FiX className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          {skills.length === 0 && (
            <span className="text-sm text-dark-400 italic">No skills added yet.</span>
          )}
        </div>
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Interests Section */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <FiStar className="w-5 h-5 text-amber-400" />
          <h2 className="text-xl font-bold text-white">Career Interests</h2>
        </div>
        <p className="text-sm text-dark-400 mb-4">Select the types of opportunities you are looking for so we can personalize your feed.</p>
        
        <div className="flex flex-wrap gap-3">
          {PRESET_INTERESTS.map((interest) => {
            const isSelected = interests.includes(interest);
            return (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                key={interest}
                onClick={() => toggleInterest(interest)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                  isSelected 
                  ? 'bg-gradient-to-r from-primary-600/20 to-blue-600/20 border-primary-500/30 text-white shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
                  : 'bg-dark-900 border-white/5 text-dark-300 hover:border-white/20 hover:text-dark-100'
                }`}
              >
                {interest}
              </motion.button>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default SkillsInterests;
