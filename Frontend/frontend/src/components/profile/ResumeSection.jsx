import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiUploadCloud, FiFileText, FiTrash2, FiMaximize2, FiCpu } from 'react-icons/fi';

const ResumeSection = ({ user }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(user?.resume || null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiScore, setAiScore] = useState(user?.resumeScore || null);

  const fileInputRef = useRef(null);

  // Drag and Drop Handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const simulateUpload = (fileObj) => {
    // Generate mock mock data for demonstration purposes
    setUploadedFile({
      name: fileObj.name,
      size: (fileObj.size / 1024 / 1024).toFixed(2) + ' MB',
      updatedAt: 'Just now'
    });
    
    // Simulate ATS AI Scan
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAiScore(85); // Mock Match Score%
    }, 2000);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      simulateUpload(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      simulateUpload(e.target.files[0]);
    }
  };

  const handleRemove = () => {
    setUploadedFile(null);
    setAiScore(null);
  };

  return (
    <div className="glass rounded-[2rem] p-6 sm:p-8">
      
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white">Resume & Documents</h2>
          <p className="text-sm text-dark-300 mt-1">Upload your latest cv to fast-track applications.</p>
        </div>
        {aiScore && (
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-bold font-mono shadow-[0_0_10px_rgba(16,185,129,0.1)]">
            <FiCpu className="w-3.5 h-3.5" /> ATS MATCH: {aiScore}%
          </div>
        )}
      </div>

      {!uploadedFile ? (
        // Dropzone Layout
        <div 
          className={`relative border-2 border-dashed rounded-2xl p-8 transition-all duration-300 flex flex-col items-center justify-center text-center
            ${dragActive ? 'border-primary-500 bg-primary-500/5' : 'border-white/10 bg-dark-900/50 hover:border-white/20 hover:bg-dark-800/50'}
          `}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input 
            ref={fileInputRef}
            type="file" 
            accept=".pdf,.doc,.docx"
            onChange={handleChange}
            className="hidden"
          />
          
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 text-primary-400">
            <FiUploadCloud className="w-8 h-8" />
          </div>
          
          <h3 className="text-lg font-bold text-white mb-2">
            Click to upload or drag and drop
          </h3>
          <p className="text-dark-400 text-sm mb-6 max-w-sm">
            PDF, DOC, or DOCX up to 5MB. Our AI will automatically parse your skills.
          </p>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-2.5 bg-white text-dark-900 font-bold rounded-xl text-sm shadow-xl shadow-white/10"
          >
            Browse Files
          </motion.button>
        </div>
      ) : (
        // Uploaded File Layout
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-dark-900/80 border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="w-12 h-12 bg-rose-500/10 text-rose-400 rounded-xl flex items-center justify-center shrink-0">
              <FiFileText className="w-6 h-6" />
            </div>
            <div className="overflow-hidden">
              <h4 className="text-white font-semibold truncate max-w-[200px] sm:max-w-xs">{uploadedFile.name}</h4>
              <p className="text-dark-400 text-xs mt-0.5">{uploadedFile.size} • Uploaded {uploadedFile.updatedAt}</p>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center gap-2 w-full sm:w-auto mt-2 sm:mt-0 pt-3 sm:pt-0 border-t border-white/5 sm:border-transparent">
            {isAnalyzing ? (
               <div className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-emerald-400 mr-2">
                 <span className="w-3.5 h-3.5 border-2 border-emerald-500/30 border-t-emerald-400 rounded-full animate-spin" />
                 Analyzing...
               </div>
            ) : aiScore && (
              <div className="sm:hidden flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 text-xs font-bold mr-2">
                <FiCpu className="w-3.5 h-3.5" /> {aiScore}%
              </div>
            )}
            
            <button className="p-2 text-dark-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors" title="Preview">
              <FiMaximize2 className="w-4 h-4" />
            </button>
            <button onClick={handleRemove} className="p-2 text-dark-300 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors" title="Delete Resume">
              <FiTrash2 className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}

    </div>
  );
};

export default ResumeSection;
