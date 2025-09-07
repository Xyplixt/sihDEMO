import React from 'react';
import { motion } from 'framer-motion';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface StressBlockProps {
  title: string;
  icon: LucideIcon;
  color: string;
  gradient: string;
  onClick: () => void;
  lastAssessment?: {
    score: number;
    date: string;
  };
}

const StressBlock: React.FC<StressBlockProps> = ({
  title,
  icon: Icon,
  color,
  gradient,
  onClick,
  lastAssessment
}) => {
  const getScoreColor = (score: number) => {
    if (score <= 3) return 'text-green-600 bg-green-100';
    if (score <= 6) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`${gradient} rounded-xl p-6 cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
    >
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 opacity-10">
        <div className="w-24 h-24 bg-white rounded-full -mr-12 -mt-12"></div>
      </div>
      
      <div className="relative z-10">
        <div className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center mb-4`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
        
        {lastAssessment ? (
          <div className="space-y-2">
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getScoreColor(lastAssessment.score)}`}>
              Score: {lastAssessment.score}/10
            </div>
            <p className="text-gray-600 text-sm">
              Last assessed: {new Date(lastAssessment.date).toLocaleDateString()}
            </p>
          </div>
        ) : (
          <p className="text-gray-600 text-sm">
            Tap to take your first assessment
          </p>
        )}
        
        <div className="mt-4 flex items-center text-gray-700 text-sm font-medium">
          <span>Assess Stress Level</span>
          <motion.div
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="ml-2"
          >
            →
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default StressBlock;