import React from 'react';
import { Check, Lightbulb, Box, Users, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  { id: 'company', label: 'Company', icon: Box },
  { id: 'idea', label: 'Idea', icon: Lightbulb },
  { id: 'product', label: 'Product', icon: Box },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'execution', label: 'Execution', icon: Rocket },
];

export default function StepIndicator({ currentStep, completedSteps }) {
  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between max-w-3xl mx-auto px-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isCompleted = completedSteps.includes(step.id);
          const isCurrent = currentStep === step.id;
          
          return (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ 
                    scale: isCurrent ? 1.1 : 1,
                    transition: { type: 'spring', stiffness: 300 }
                  }}
                  className={`
                    w-12 h-12 rounded-full flex items-center justify-center
                    transition-all duration-300 border-2
                    ${isCompleted 
                      ? 'bg-emerald-500 border-emerald-500 text-white' 
                      : isCurrent 
                        ? 'bg-slate-800 border-emerald-500 text-emerald-500' 
                        : 'bg-slate-800 border-slate-600 text-slate-500'}
                  `}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <Icon className="w-5 h-5" />
                  )}
                </motion.div>
                <span className={`
                  mt-2 text-xs font-medium
                  ${isCurrent ? 'text-emerald-400' : isCompleted ? 'text-emerald-500' : 'text-slate-500'}
                `}>
                  {step.label}
                </span>
              </div>
              
              {index < steps.length - 1 && (
                <div className={`
                  flex-1 h-0.5 mx-2 transition-colors duration-300
                  ${completedSteps.includes(steps[index + 1].id) || completedSteps.includes(step.id)
                    ? 'bg-emerald-500' 
                    : 'bg-slate-700'}
                `} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}