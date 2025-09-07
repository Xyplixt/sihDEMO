import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Briefcase, 
  Heart, 
  Activity, 
  DollarSign, 
  User,
  BarChart3,
  Users,
  MessageCircle,
  Sparkles,
  Stethoscope
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { StressCategory } from '../types';
import StressBlock from '../components/Dashboard/StressBlock';
import QuickAccessBlock from '../components/Dashboard/QuickAccessBlock';
import AssessmentModal from '../components/Dashboard/AssessmentModal';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<StressCategory | null>(null);
  const [assessmentHistory, setAssessmentHistory] = useState<Record<StressCategory, any>>({
    exams: { score: 7, date: '2025-01-10' },
    career: null,
    relationships: { score: 4, date: '2025-01-08' },
    health: { score: 6, date: '2025-01-05' },
    financial: null,
    personal: { score: 5, date: '2025-01-03' }
  });

  const stressCategories = [
    {
      id: 'exams' as StressCategory,
      title: 'Exams',
      icon: GraduationCap,
      color: 'bg-blue-500',
      gradient: 'bg-gradient-to-br from-pastel-blue to-blue-100'
    },
    {
      id: 'career' as StressCategory,
      title: 'Career',
      icon: Briefcase,
      color: 'bg-purple-500',
      gradient: 'bg-gradient-to-br from-pastel-lavender to-purple-100'
    },
    {
      id: 'relationships' as StressCategory,
      title: 'Relationships',
      icon: Heart,
      color: 'bg-pink-500',
      gradient: 'bg-gradient-to-br from-pastel-pink to-pink-100'
    },
    {
      id: 'health' as StressCategory,
      title: 'Health',
      icon: Activity,
      color: 'bg-green-500',
      gradient: 'bg-gradient-to-br from-pastel-mint to-green-100'
    },
    {
      id: 'financial' as StressCategory,
      title: 'Financial',
      icon: DollarSign,
      color: 'bg-yellow-500',
      gradient: 'bg-gradient-to-br from-pastel-yellow to-yellow-100'
    },
    {
      id: 'personal' as StressCategory,
      title: 'Personal',
      icon: User,
      color: 'bg-orange-500',
      gradient: 'bg-gradient-to-br from-pastel-peach to-orange-100'
    }
  ];

  const quickAccessItems = [
    {
      title: 'Stats',
      icon: BarChart3,
      color: 'bg-blue-500',
      action: () => navigate('/stats')
    },
    {
      title: 'Sessions',
      icon: Users,
      color: 'bg-green-500',
      action: () => navigate('/sessions')
    },
    {
      title: 'Clinic',
      icon: Stethoscope,
      color: 'bg-purple-500',
      action: () => navigate('/clinic')
    },
    {
      title: 'Chatbot',
      icon: MessageCircle,
      color: 'bg-orange-500',
      action: () => alert('Chatbot feature coming soon!')
    }
  ];

  const handleAssessmentComplete = (score: number, responses: Record<string, any>) => {
    if (!selectedCategory) return;
    
    setAssessmentHistory(prev => ({
      ...prev,
      [selectedCategory]: {
        score,
        date: new Date().toISOString().split('T')[0],
        responses
      }
    }));
    
    setSelectedCategory(null);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Sparkles className="w-8 h-8 text-yellow-500 mx-auto mb-4 animate-bounce-gentle" />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            {getGreeting()}, {user?.name}!
          </h1>
          <p className="text-xl text-gray-600">
            Ready to check in with your mental wellness today?
          </p>
        </motion.div>

        {/* Stress Assessment Blocks */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Stress Assessment Areas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stressCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <StressBlock
                  title={category.title}
                  icon={category.icon}
                  color={category.color}
                  gradient={category.gradient}
                  onClick={() => setSelectedCategory(category.id)}
                  lastAssessment={assessmentHistory[category.id]}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Access */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Quick Access
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickAccessItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
              >
                <QuickAccessBlock
                  title={item.title}
                  icon={item.icon}
                  color={item.color}
                  onClick={item.action}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Assessment Modal */}
        {selectedCategory && (
          <AssessmentModal
            isOpen={!!selectedCategory}
            onClose={() => setSelectedCategory(null)}
            category={selectedCategory}
            onComplete={handleAssessmentComplete}
          />
        )}
      </div>
    </div>
  );
};

export default DashboardPage;