import { FiUploadCloud } from 'react-icons/fi';

const EmployerProfile = () => {
  return (
    <div className="p-6 sm:p-10 max-w-4xl mx-auto space-y-8">
      
      <div>
        <h1 className="text-3xl font-extrabold text-white mb-2">Company Profile</h1>
        <p className="text-dark-300">Manage your brand presence on the Student Opportunity Platform.</p>
      </div>

      <div className="glass-strong rounded-3xl p-6 sm:p-10 border border-white/5 space-y-8">
         
         <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 border-b border-white/5 pb-8">
            <div className="w-24 h-24 rounded-2xl bg-dark-900 border border-white/10 flex items-center justify-center overflow-hidden relative group shrink-0">
               <span className="text-3xl font-bold text-dark-400">TN</span>
               <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                  <FiUploadCloud className="w-6 h-6 text-white" />
               </div>
            </div>
            <div className="flex-1 space-y-1 w-full">
               <h2 className="text-lg font-bold text-white">Company Logo</h2>
               <p className="text-sm text-dark-400">Recommended size: 256x256px. Formats: JPG, PNG, SVG.</p>
               <div className="pt-2">
                  <button className="px-4 py-2 text-xs font-bold text-white bg-dark-800 hover:bg-dark-700 rounded-lg transition-colors border border-white/5">
                     Upload New Image
                  </button>
               </div>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-dark-300">Company Name</label>
              <input type="text" defaultValue="TechNova Solutions" className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-dark-300">Industry</label>
              <input type="text" defaultValue="Software Development" className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-dark-300">Official Website</label>
              <input type="url" defaultValue="https://technova.io" className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-dark-300">Contact Email (Internal)</label>
              <input type="email" defaultValue="careers@technova.io" className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors" />
            </div>
         </div>

         <div className="space-y-2">
            <label className="text-sm font-semibold text-dark-300">Company Description / Bio</label>
            <textarea rows="4" defaultValue="TechNova Solutions is a leading AI infrastructural firm optimizing cloud computing paths for Fortune 500s." className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500 outline-none transition-colors resize-none"></textarea>
         </div>

         <div className="pt-6 border-t border-white/5 flex justify-end">
            <button className="px-8 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-primary-600 to-accent-600 shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all">
               Save Profile Changes
            </button>
         </div>

      </div>

    </div>
  );
};

export default EmployerProfile;
