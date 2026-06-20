import { motion } from 'framer-motion';

const EmployerAnalyticsPage = () => {
  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto space-y-8">
      
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white mb-2">Hiring Analytics</h1>
        <p className="text-dark-300">Measure your engagement metrics and track applicant skill parity over time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         
         {/* Chart 1: Daily Views vs Applications */}
         <div className="glass-strong rounded-3xl p-6 sm:p-8 border border-white/5 h-[400px] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 blur-3xl rounded-full pointer-events-none" />
            
            <div className="relative z-10">
               <h2 className="text-xl font-bold text-white mb-1">Views vs Applications</h2>
               <p className="text-sm text-dark-300">Conversion funnel over the last 14 days</p>
            </div>
            
            <div className="flex-1 mt-8 mb-4 flex items-end justify-between gap-1 sm:gap-4 px-2 sm:px-4 border-b border-white/10 pb-4 relative z-10 text-xs">
               <div className="absolute inset-x-0 bottom-1/2 border-b border-white/5 border-dashed" />
               
               {[80, 60, 40, 90, 100, 75, 45].map((h, i) => (
                  <div key={`col-${i}`} className="w-full flex justify-center gap-1">
                     <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: i * 0.1, type: "spring" }}
                        className="w-full max-w-[20px] bg-dark-700 rounded-t-lg relative group"
                        title="Views"
                     />
                     <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${h * 0.3}%` }}
                        transition={{ delay: i * 0.1 + 0.1, type: "spring" }}
                        className="w-full max-w-[20px] bg-primary-500 rounded-t-lg relative group"
                        title="Applications"
                     />
                  </div>
               ))}
            </div>
         </div>

         {/* Chart 2: Top Skills Demanded vs Found */}
         <div className="glass-strong rounded-3xl p-6 sm:p-8 border border-white/5 h-[400px] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 blur-3xl rounded-full pointer-events-none" />
            
            <div className="relative z-10">
               <h2 className="text-xl font-bold text-white mb-1">Applicant Skill Gap Analysis</h2>
               <p className="text-sm text-dark-300">Skills you require vs Skills present in your applicants' resumes</p>
            </div>
            
            <div className="flex-1 mt-8 flex flex-col justify-center gap-6 relative z-10">
               {[
                  { name: 'React', required: 90, found: 85 },
                  { name: 'Node.js', required: 80, found: 40 },
                  { name: 'Python', required: 70, found: 95 },
                  { name: 'AWS', required: 60, found: 20 },
               ].map((skill, i) => (
                  <div key={skill.name} className="space-y-2">
                     <div className="flex justify-between text-xs font-bold">
                        <span className="text-white">{skill.name}</span>
                        <span className="text-dark-400">Match Gap: {Math.abs(skill.required - skill.found)}%</span>
                     </div>
                     <div className="relative h-2 bg-dark-900 rounded-full overflow-hidden">
                        <motion.div 
                           initial={{ width: 0 }}
                           animate={{ width: `${skill.found}%` }}
                           transition={{ delay: i * 0.2 }}
                           className={`absolute top-0 left-0 h-full rounded-full ${skill.found >= skill.required ? 'bg-emerald-500' : 'bg-rose-500'}`}
                        />
                        <div 
                           style={{ left: `${skill.required}%` }}
                           className="absolute top-0 w-1 h-full bg-white z-10"
                           title="Required Baseline"
                        />
                     </div>
                  </div>
               ))}
            </div>
         </div>

      </div>
    </div>
  );
};

export default EmployerAnalyticsPage;
