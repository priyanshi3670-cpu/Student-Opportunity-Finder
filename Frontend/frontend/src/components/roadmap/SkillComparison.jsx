import { FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

const SkillComparison = ({ career }) => {
  // Mock user data from Profile context
  const userSkills = ['Python', 'HTML/CSS', 'JavaScript'];

  const requiredOriginal = career?.requiredSkills || [];
  
  const haveSkills = requiredOriginal.filter(skill => userSkills.includes(skill));
  const needSkills = requiredOriginal.filter(skill => !userSkills.includes(skill));

  return (
    <div className="glass-strong rounded-3xl p-6 border border-white/5">
      <h3 className="text-lg font-bold text-white mb-6">Skill Analysis</h3>

      <div className="space-y-6">
        {/* Acquired Skills */}
        <div>
          <h4 className="flex items-center gap-2 text-sm font-semibold text-emerald-400 mb-3">
            <FiCheckCircle className="w-4 h-4" /> You Already Have
          </h4>
          <div className="flex flex-wrap gap-2">
            {haveSkills.length > 0 ? (
              haveSkills.map(skill => (
                <span key={skill} className="px-3 py-1.5 glass rounded-lg text-xs font-medium text-emerald-300 border border-emerald-500/20">
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-xs text-dark-400 italic">No exact matches yet.</p>
            )}
          </div>
        </div>

        {/* Missing Skills */}
        <div>
          <h4 className="flex items-center gap-2 text-sm font-semibold text-rose-400 mb-3">
            <FiAlertCircle className="w-4 h-4" /> Skills to Learn
          </h4>
          <div className="flex flex-wrap gap-2">
            {needSkills.length > 0 ? (
              needSkills.map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-rose-500/10 rounded-lg text-xs font-medium text-rose-300 border border-rose-500/20">
                  + {skill}
                </span>
              ))
            ) : (
              <p className="text-xs text-emerald-400 italic font-medium">You have all required skills!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillComparison;
