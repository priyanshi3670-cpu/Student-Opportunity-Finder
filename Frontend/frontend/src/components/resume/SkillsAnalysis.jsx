import { motion } from 'framer-motion';
import { FiCode, FiUsers, FiAlertCircle } from 'react-icons/fi';

const SkillsAnalysis = ({ extractedSkills }) => {
  const { technical, soft, missing } = extractedSkills;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <div className="glass-strong rounded-3xl p-6 sm:p-8 h-full border border-white/5">
      <h3 className="text-xl font-bold text-white mb-6">Skill Extraction & Analysis</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Found Skills */}
        <div className="space-y-6">
          {/* Technical Skills */}
          <div>
            <h4 className="flex items-center gap-2 text-sm font-semibold text-primary-400 mb-3 tracking-wide">
              <FiCode className="w-4 h-4" /> Hard Skills Found
            </h4>
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-2"
            >
              {technical.map(skill => (
                <motion.span 
                  key={skill}
                  variants={itemVariants}
                  className="px-3 py-1.5 glass rounded-lg text-sm font-medium text-white border border-white/10"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Soft Skills */}
          <div>
            <h4 className="flex items-center gap-2 text-sm font-semibold text-accent-400 mb-3 tracking-wide">
              <FiUsers className="w-4 h-4" /> Soft Skills Found
            </h4>
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-2"
            >
              {soft.map(skill => (
                <motion.span 
                  key={skill}
                  variants={itemVariants}
                  className="px-3 py-1.5 bg-white/5 rounded-lg text-sm font-medium text-dark-200 border border-white/5"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Missing / Recommended Skills */}
        <div className="bg-rose-500/5 border border-rose-500/10 rounded-2xl p-5">
          <h4 className="flex items-center gap-2 text-sm font-semibold text-rose-400 mb-2">
            <FiAlertCircle className="w-4 h-4" /> High-Demand Missing Skills
          </h4>
          <p className="text-xs text-dark-400 mb-4 leading-relaxed">
            Based on your target industry (Software Engineering), adding these skills can boost your ATS match rate by 35%.
          </p>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-wrap gap-2"
          >
            {missing.map((skill, index) => (
              <motion.button 
                key={skill}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 rounded-lg text-sm font-medium text-rose-300 border border-rose-500/20 transition-colors flex items-center gap-1 group"
              >
                + {skill}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SkillsAnalysis;
