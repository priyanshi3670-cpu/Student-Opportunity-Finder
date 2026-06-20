import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CareerSelector from '../components/roadmap/CareerSelector';
import RoadmapTimeline from '../components/roadmap/RoadmapTimeline';
import ProgressTracker from '../components/roadmap/ProgressTracker';
import SkillComparison from '../components/roadmap/SkillComparison';
import RecommendationSection from '../components/roadmap/RecommendationSection';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { careerPaths } from '../data/mockRoadmaps';

const RoadmapPage = () => {
  const { isAuthenticated } = useAuth();
  const [careers, setCareers] = useState([]);
  const [activeCareer, setActiveCareer] = useState(null);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchRoadmaps = async () => {
    if (!isAuthenticated) {
      setCareers(careerPaths || []);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const response = await api.get('/roadmaps');
      setCareers(response.data.available || []);
      
      // If the user already has active saved roadmaps, load the first one
      if (response.data.active && response.data.active.length > 0) {
        const latest = response.data.active[0];
        setActiveCareer(latest);
        setCompletedSteps(latest.completedSteps || []);
      }
    } catch (err) {
      console.error("Error fetching roadmaps:", err);
      setCareers(careerPaths || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoadmaps();
  }, [isAuthenticated]);

  const handleSelectCareer = async (careerId) => {
    try {
      // Find preset details
      const preset = careers.find(c => c.id === careerId);
      if (!preset) return;

      // Save/activate it in database
      const response = await api.post('/roadmaps', { career_id: careerId });
      setActiveCareer(response.data);
      setCompletedSteps(response.data.completedSteps || []);
    } catch (err) {
      console.error("Error activating roadmap:", err);
    }
  };

  const generateAIRoadmap = async () => {
    setIsGeneratingAI(true);
    try {
      // Step 1: Generate personalized details
      const genResponse = await api.post('/roadmaps/generate');
      const personalized = genResponse.data;

      // Step 2: Save/activate it in database
      const saveResponse = await api.post('/roadmaps', personalized);
      setActiveCareer(saveResponse.data);
      setCompletedSteps(saveResponse.data.completedSteps || []);
    } catch (err) {
      console.error("Error generating AI roadmap:", err);
      alert("Failed to generate AI roadmap. Please check server logs.");
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const toggleStepCompletion = async (stepId) => {
    if (!activeCareer || !activeCareer.id) return;

    const updated = completedSteps.includes(stepId)
      ? completedSteps.filter(id => id !== stepId)
      : [...completedSteps, stepId];

    setCompletedSteps(updated);

    try {
      await api.put(`/roadmaps/${activeCareer.id}/steps`, { completedSteps: updated });
    } catch (err) {
      console.error("Error saving step completion:", err);
    }
  };

  const handleBack = () => {
    setActiveCareer(null);
    setCompletedSteps([]);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
        <span className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
        <span className="ml-3 text-dark-300">Loading career paths...</span>
      </div>
    );
  }

  return (
    <div className="relative min-h-[calc(100vh-80px)] isolate overflow-hidden pb-20">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-dark-950 -z-10" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/10 via-dark-950 to-accent-900/10 -z-10" />
      
      {/* Glow orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      {/* Persistent Header */}
      <div className="pt-12 lg:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center mb-12">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight"
        >
          Career <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Roadmaps 🚀</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-dark-300 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed"
        >
          {activeCareer 
            ? `Follow the structured path below to master ${activeCareer.title}.`
            : "Choose your dream career path and follow a structured roadmap to achieve it step by step."}
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {!activeCareer ? (
            <motion.div
              key="selector"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <CareerSelector 
                careers={careers} 
                onSelect={handleSelectCareer} 
                onGenerateAI={generateAIRoadmap}
                isGeneratingAI={isGeneratingAI}
              />
            </motion.div>
          ) : (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
               <ProgressTracker career={activeCareer} completedSteps={completedSteps} onBack={handleBack} />

               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                  <div className="lg:col-span-2">
                     <RoadmapTimeline career={activeCareer} completedSteps={completedSteps} onToggleStep={toggleStepCompletion} />
                  </div>
                  <div className="lg:col-span-1 space-y-8 sticky top-28">
                     <SkillComparison career={activeCareer} />
                     <RecommendationSection career={activeCareer} />
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default RoadmapPage;
