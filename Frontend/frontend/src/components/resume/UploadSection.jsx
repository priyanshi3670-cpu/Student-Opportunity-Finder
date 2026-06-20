import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUploadCloud, FiFileText, FiX, FiCheckCircle } from 'react-icons/fi';

const UploadSection = ({ onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    validateAndSetFile(droppedFile);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    validateAndSetFile(selectedFile);
  };

  const validateAndSetFile = (f) => {
    if (f && (f.type === 'application/pdf' || f.name.endsWith('.docx') || f.name.endsWith('.doc'))) {
      if (f.size <= 5 * 1024 * 1024) { // 5MB limit
        setFile(f);
      } else {
        alert("File is too large. Max size is 5MB.");
      }
    } else {
      alert("Invalid file format. Please upload PDF or DOCX.");
    }
  };

  const handleSubmit = () => {
    if (file) {
      onUpload(file);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6 sm:p-10 text-center max-w-3xl mx-auto w-full border border-white/5"
    >
      <div className="mb-6 flex justify-center">
        <div className="w-16 h-16 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-full flex items-center justify-center border border-white/10 shadow-inner">
          <FiUploadCloud className="w-8 h-8 text-primary-400" />
        </div>
      </div>

      <h2 className="text-2xl font-bold text-white mb-2">Upload Your Resume</h2>
      <p className="text-dark-400 mb-8 max-w-md mx-auto">
        PDF or DOCX up to 5MB. We'll analyze it against industry standards and provide actionable insights.
      </p>

      <AnimatePresence mode="wait">
        {!file ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-10 transition-colors duration-300 relative ${
              isDragging ? 'border-primary-500 bg-primary-500/10 block' : 'border-white/20 bg-dark-900/50 hover:bg-white/5 hover:border-white/30'
            }`}
          >
            <input
              type="file"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="flex flex-col items-center pointer-events-none">
              <FiFileText className="w-10 h-10 text-dark-500 mb-4" />
              <p className="text-white font-medium mb-1">Drag and drop your resume here</p>
              <p className="text-sm text-dark-400">or click to browse files</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="file-preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center"
          >
            <div className="bg-dark-900/80 border border-white/10 rounded-2xl p-6 w-full max-w-md mb-6 flex items-center justify-between">
              <div className="flex items-center gap-4 overflow-hidden">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FiCheckCircle className="w-6 h-6 text-emerald-400" />
                </div>
                <div className="text-left overflow-hidden">
                  <p className="text-white font-semibold truncate">{file.name}</p>
                  <p className="text-xs text-dark-400">{(file.size / 1024 / 1024).toFixed(2)} MB • Ready to analyze</p>
                </div>
              </div>
              <button 
                onClick={() => setFile(null)}
                className="p-2 hover:bg-white/10 rounded-full text-dark-400 hover:text-white transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={handleSubmit}
              className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold rounded-xl shadow-xl shadow-primary-500/20 hover:shadow-primary-500/40 hover:-translate-y-1 transition-all w-full max-w-md text-lg flex items-center justify-center gap-2"
            >
              <HiOutlineSparkles className="w-5 h-5" />
              Analyze Resume Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

import { HiOutlineSparkles } from 'react-icons/hi';
export default UploadSection;
