import React from 'react';
import { motion } from 'framer-motion';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface QuickAccessBlockProps {
  title: string;
  icon: LucideIcon;
  color: string;
  onClick: () => void;
}

const QuickAccessBlock: React.FC<QuickAccessBlockProps> = ({
  title,
  icon: Icon,
  color,
  onClick
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100"
    >
      <div className="text-center">
        <div className={`w-16 h-16 ${color} rounded-full flex items-center justify-center mx-auto mb-3`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
      </div>
    </motion.div>
  );
};

export default QuickAccessBlock;