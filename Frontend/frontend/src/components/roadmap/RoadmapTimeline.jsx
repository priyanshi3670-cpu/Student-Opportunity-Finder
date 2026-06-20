import { motion } from 'framer-motion';
import StepCard from './StepCard';

const RoadmapTimeline = ({ career, completedSteps, onToggleStep }) => {
  return (
    <div className="relative py-4 pl-4 sm:pl-8">
      {/* The main vertical line */}
      <div className="absolute top-0 bottom-0 left-8 sm:left-12 w-1 bg-dark-800 rounded-full" />
      
      {/* Animated active vertical line overlay */}
      <motion.div
        className="absolute top-0 left-8 sm:left-12 w-1 bg-gradient-to-b from-primary-500 to-accent-500 rounded-full"
        initial={{ height: 0 }}
        animate={{ 
           height: career.steps.length > 0 
           ? `${(completedSteps.length / career.steps.length) * 100}%` 
           : 0 
        }}
        transition={{ duration: 1, type: 'spring' }}
      />

      <div className="space-y-12">
        {career.steps.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id);
          
          return (
            <StepCard
              key={step.id}
              step={step}
              index={index}
              isCompleted={isCompleted}
              onToggle={() => onToggleStep(step.id)}
            />
          );
        })}

        {career.steps.length === 0 && (
           <div className="p-8 text-center text-dark-400">
              Roadmap steps are currently being generated for this advanced path. Check back soon!
           </div>
        )}
      </div>
    </div>
  );
};

export default RoadmapTimeline;
