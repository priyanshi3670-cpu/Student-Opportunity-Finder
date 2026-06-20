import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import UploadSection from '../components/resume/UploadSection';
import ScoreCard from '../components/resume/ScoreCard';
import SkillsAnalysis from '../components/resume/SkillsAnalysis';
import Suggestions from '../components/resume/Suggestions';
import JobMatch from '../components/resume/JobMatch';
import HistorySection from '../components/resume/HistorySection';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const AIResumePage = () => {
  const { isAuthenticated } = useAuth();
  const [analysisState, setAnalysisState] = useState('idle'); // 'idle', 'analyzing', 'complete'
  const [history, setHistory] = useState([]);
  const [scoreData, setScoreData] = useState(null);
  const [extractedSkills, setExtractedSkills] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [jobs, setJobs] = useState([]);
  
  const fetchHistory = async () => {
    if (!isAuthenticated) return;
    try {
      const response = await api.get('/resume/history');
      setHistory(response.data);
    } catch (err) {
      console.error("Error fetching resume history:", err);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchHistory();
    } else {
      setHistory([]);
    }
  }, [isAuthenticated]);

  const handleUpload = async (file) => {
    setAnalysisState('analyzing');
    try {
      const formData = new FormData();
      formData.append('resume', file);

      const response = await api.post('/resume/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      const data = response.data;
      setScoreData(data.scoreData);
      setExtractedSkills(data.extractedSkills);
      setSuggestions(data.suggestions);
      setJobs(data.jobs);

      fetchHistory();
      setAnalysisState('complete');
    } catch (err) {
      console.error("Error analyzing resume:", err);
      alert(err.response?.data?.message || "Failed to analyze resume. Please check server logs.");
      setAnalysisState('idle');
    }
  };

  const handleReset = () => {
    setAnalysisState('idle');
    setScoreData(null);
    setExtractedSkills(null);
    setSuggestions([]);
    setJobs([]);
  };

  return (
    <div className="relative min-h-[calc(100vh-80px)] isolate overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-dark-950 -z-10" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/10 via-dark-950 to-pink-900/10 -z-10" />
      
      {/* Glow orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary-500/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-500/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight"
          >
            AI Resume <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Analyzer 🚀</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-dark-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Upload your resume and get instant AI-powered insights, skill analysis, and actionable improvement suggestions tailored to industry standards.
          </motion.p>
        </div>
 
        {/* Dynamic Content based on State */}
        <AnimatePresence mode="wait">
          
          {analysisState === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <UploadSection onUpload={handleUpload} />
              
              <div className="mt-16">
                <HistorySection history={history} />
              </div>
            </motion.div>
          )}
 
          {analysisState === 'analyzing' && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center py-20"
            >
               <div className="relative w-32 h-32 mb-8">
                  <div className="absolute inset-0 border-4 border-white/10 rounded-full" />
                  <div className="absolute inset-0 border-4 border-primary-500 rounded-full border-t-transparent animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center text-4xl">
                     🤖
                  </div>
               </div>
               <h3 className="text-2xl font-bold text-white mb-2">Analyzing Resume...</h3>
               <p className="text-dark-400">Extracting skills, evaluating formatting, and finding job matches.</p>
            </motion.div>
          )}
 
          {analysisState === 'complete' && scoreData && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, staggerChildren: 0.1 }}
              className="space-y-8"
            >
              <div className="flex justify-end mb-4">
                 <button onClick={handleReset} className="text-sm font-semibold text-dark-300 hover:text-white transition-colors glass px-4 py-2 rounded-lg">
                    Analyze Another Resume
                 </button>
              </div>
 
              {/* Dashboard Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                   <ScoreCard scoreData={scoreData} />
                </div>
                <div className="lg:col-span-2">
                   <SkillsAnalysis extractedSkills={extractedSkills} />
                </div>
              </div>
 
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                 <Suggestions suggestions={suggestions} />
                 <JobMatch jobs={jobs} />
              </div>
              
            </motion.div>
          )}
 
        </AnimatePresence>
 
      </div>
    </div>
  );
};
 
export default AIResumePage;
