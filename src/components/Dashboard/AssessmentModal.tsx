import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { StressCategory, QuestionnaireQuestion } from '../../types';
import Modal from '../UI/Modal';
import LoadingSpinner from '../UI/LoadingSpinner';

interface AssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: StressCategory;
  onComplete: (score: number, responses: Record<string, any>) => void;
}

const AssessmentModal: React.FC<AssessmentModalProps> = ({
  isOpen,
  onClose,
  category,
  onComplete
}) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getQuestionnaire = (category: StressCategory): QuestionnaireQuestion[] => {
    const questionnaires = {
      exams: [
        {
          id: 'exam_1',
          question: 'How prepared do you feel for your upcoming exams?',
          type: 'scale' as const,
          required: true
        },
        {
          id: 'exam_2',
          question: 'How many hours do you study daily on average?',
          type: 'multiple-choice' as const,
          options: ['Less than 2 hours', '2-4 hours', '4-6 hours', '6-8 hours', 'More than 8 hours'],
          required: true
        },
        {
          id: 'exam_3',
          question: 'Rate your current stress level about exams',
          type: 'scale' as const,
          required: true
        }
      ],
      career: [
        {
          id: 'career_1',
          question: 'How confident are you about your career prospects?',
          type: 'scale' as const,
          required: true
        },
        {
          id: 'career_2',
          question: 'Do you have a clear career direction?',
          type: 'multiple-choice' as const,
          options: ['Very clear', 'Somewhat clear', 'Uncertain', 'Very uncertain'],
          required: true
        },
        {
          id: 'career_3',
          question: 'Rate your anxiety about future job prospects',
          type: 'scale' as const,
          required: true
        }
      ],
      relationships: [
        {
          id: 'rel_1',
          question: 'How satisfied are you with your social connections?',
          type: 'scale' as const,
          required: true
        },
        {
          id: 'rel_2',
          question: 'Do you feel you have adequate emotional support?',
          type: 'multiple-choice' as const,
          options: ['Definitely', 'Mostly', 'Sometimes', 'Rarely', 'Never'],
          required: true
        },
        {
          id: 'rel_3',
          question: 'Rate your stress about maintaining relationships',
          type: 'scale' as const,
          required: true
        }
      ],
      health: [
        {
          id: 'health_1',
          question: 'How would you rate your overall physical health?',
          type: 'scale' as const,
          required: true
        },
        {
          id: 'health_2',
          question: 'How many hours of sleep do you get on average?',
          type: 'multiple-choice' as const,
          options: ['Less than 5 hours', '5-6 hours', '6-7 hours', '7-8 hours', 'More than 8 hours'],
          required: true
        },
        {
          id: 'health_3',
          question: 'Rate your stress about health and wellness',
          type: 'scale' as const,
          required: true
        }
      ],
      financial: [
        {
          id: 'fin_1',
          question: 'How worried are you about your financial situation?',
          type: 'scale' as const,
          required: true
        },
        {
          id: 'fin_2',
          question: 'Do you have enough money for basic needs?',
          type: 'multiple-choice' as const,
          options: ['Always', 'Usually', 'Sometimes', 'Rarely', 'Never'],
          required: true
        },
        {
          id: 'fin_3',
          question: 'Rate your anxiety about student loans/debt',
          type: 'scale' as const,
          required: true
        }
      ],
      personal: [
        {
          id: 'personal_1',
          question: 'How satisfied are you with your personal growth?',
          type: 'scale' as const,
          required: true
        },
        {
          id: 'personal_2',
          question: 'Do you feel you have enough time for personal interests?',
          type: 'multiple-choice' as const,
          options: ['Always', 'Often', 'Sometimes', 'Rarely', 'Never'],
          required: true
        },
        {
          id: 'personal_3',
          question: 'Rate your overall life satisfaction',
          type: 'scale' as const,
          required: true
        }
      ]
    };

    return questionnaires[category] || [];
  };

  const questions = getQuestionnaire(category);
  const currentQuestionData = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleResponse = (value: any) => {
    setResponses(prev => ({
      ...prev,
      [currentQuestionData.id]: value
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Calculate basic score (average of scale responses)
    const scaleResponses = Object.entries(responses)
      .filter(([key]) => questions.find(q => q.id === key && q.type === 'scale'))
      .map(([, value]) => value);
    
    const averageScore = scaleResponses.length > 0 
      ? scaleResponses.reduce((sum, score) => sum + score, 0) / scaleResponses.length
      : 5;

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onComplete(Math.round(averageScore), responses);
    setIsSubmitting(false);
    setCurrentQuestion(0);
    setResponses({});
    onClose();
  };

  const isCurrentAnswered = currentQuestionData && responses[currentQuestionData.id] !== undefined;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${category.charAt(0).toUpperCase() + category.slice(1)} Stress Assessment`}
      maxWidth="max-w-3xl"
    >
      {isSubmitting ? (
        <div className="text-center py-16">
          <LoadingSpinner size="lg" />
          <p className="text-gray-600 mt-6 text-lg">Processing your assessment...</p>
        </div>
      ) : (
        <div className="min-h-[400px] flex flex-col justify-center">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(progress)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
                className="bg-primary-600 h-2 rounded-full"
              />
            </div>
          </div>

          {currentQuestionData && (
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="text-center px-4"
            >
              <h3 className="text-2xl font-semibold text-gray-800 mb-10 leading-relaxed">
                {currentQuestionData.question}
              </h3>

              {currentQuestionData.type === 'scale' && (
                <div className="space-y-6 max-w-2xl mx-auto">
                  <div className="flex justify-between text-sm text-gray-500 mb-4">
                    <span>Not at all</span>
                    <span>Extremely</span>
                  </div>
                  <div className="flex justify-center space-x-3">
                    {[...Array(10)].map((_, i) => (
                      <motion.button
                        key={i}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleResponse(i + 1)}
                        className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-base font-medium transition-all ${
                          responses[currentQuestionData.id] === i + 1
                            ? 'border-primary-600 bg-primary-600 text-white'
                            : 'border-gray-300 hover:border-primary-400'
                        }`}
                      >
                        {i + 1}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {currentQuestionData.type === 'multiple-choice' && (
                <div className="space-y-4 max-w-2xl mx-auto">
                  {currentQuestionData.options?.map((option, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleResponse(option)}
                      className={`w-full p-5 text-center rounded-lg border-2 transition-all text-lg ${
                        responses[currentQuestionData.id] === option
                          ? 'border-primary-600 bg-primary-50 text-primary-700'
                          : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                      }`}
                    >
                      {option}
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-12 pt-8 border-t border-gray-100">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className={`px-8 py-3 rounded-lg font-medium transition-all ${
                currentQuestion === 0
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Previous
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              disabled={!isCurrentAnswered}
              className={`px-8 py-3 rounded-lg font-medium transition-all ${
                !isCurrentAnswered
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-primary-600 text-white hover:bg-primary-700'
              }`}
            >
              {currentQuestion === questions.length - 1 ? 'Complete' : 'Next'}
            </motion.button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default AssessmentModal;