import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingDown, 
  Calendar, 
  Brain, 
  Moon, 
  Music, 
  Activity,
  Target,
  Award,
  BarChart3,
  LineChart,
  Clock,
  Sparkles,
  Download,
  X
} from 'lucide-react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { format, subDays, startOfWeek, startOfMonth, startOfYear } from 'date-fns';

const StatsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('weekly');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [generatedSchedule, setGeneratedSchedule] = useState<any>(null);

  // Mock data for stress levels over time
  const generateStressData = (range: string) => {
    const baseData = {
      daily: Array.from({ length: 7 }, (_, i) => ({
        date: format(subDays(new Date(), 6 - i), 'MMM dd'),
        stress: Math.max(2, 8 - i * 0.3 + Math.random() * 2),
        meditation: i * 5 + Math.random() * 10,
        sleep: 6 + Math.random() * 2,
        music: i * 3 + Math.random() * 5
      })),
      weekly: Array.from({ length: 8 }, (_, i) => ({
        date: format(subDays(startOfWeek(new Date()), (7 - i) * 7), 'MMM dd'),
        stress: Math.max(2, 9 - i * 0.5 + Math.random() * 1.5),
        meditation: i * 8 + Math.random() * 15,
        sleep: 6.5 + Math.random() * 1.5,
        music: i * 4 + Math.random() * 8
      })),
      monthly: Array.from({ length: 6 }, (_, i) => ({
        date: format(subDays(startOfMonth(new Date()), (5 - i) * 30), 'MMM'),
        stress: Math.max(2, 9 - i * 0.8 + Math.random() * 1),
        meditation: i * 12 + Math.random() * 20,
        sleep: 7 + Math.random() * 1,
        music: i * 6 + Math.random() * 10
      })),
      yearly: Array.from({ length: 3 }, (_, i) => ({
        date: `${2023 + i}`,
        stress: Math.max(2, 8 - i * 1.2),
        meditation: i * 50 + Math.random() * 30,
        sleep: 7.2 + Math.random() * 0.5,
        music: i * 25 + Math.random() * 15
      }))
    };
    return baseData[range];
  };

  const stressData = generateStressData(timeRange);

  const wellnessActivities = [
    { name: 'Meditation', value: 35, color: '#8B5CF6' },
    { name: 'Sleep', value: 30, color: '#06B6D4' },
    { name: 'Music', value: 20, color: '#10B981' },
    { name: 'Exercise', value: 15, color: '#F59E0B' }
  ];

  const improvementStats = [
    {
      title: 'Stress Reduction',
      value: '32%',
      change: '-8% from last month',
      icon: TrendingDown,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Sleep Quality',
      value: '7.8/10',
      change: '+1.2 from last month',
      icon: Moon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Meditation Streak',
      value: '12 days',
      change: 'Personal best!',
      icon: Brain,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Wellness Score',
      value: '8.2/10',
      change: '+0.7 from last month',
      icon: Award,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  const mentalHealthTips = [
    {
      icon: Brain,
      title: 'Meditation Benefits',
      description: 'Regular meditation reduces cortisol levels by up to 23% and improves emotional regulation.',
      gradient: 'from-purple-100 to-purple-200'
    },
    {
      icon: Moon,
      title: 'Sleep & Stress',
      description: '7-9 hours of quality sleep can reduce stress hormones and improve cognitive function by 40%.',
      gradient: 'from-blue-100 to-blue-200'
    },
    {
      icon: Music,
      title: 'Music Therapy',
      description: 'Listening to calming music for 30 minutes can lower blood pressure and reduce anxiety levels.',
      gradient: 'from-green-100 to-green-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Your Wellness Journey
          </h1>
          <p className="text-xl text-gray-600">
            Track your progress and celebrate your mental health improvements
          </p>
        </motion.div>

        {/* Time Range Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card p-6 mb-8"
        >
          <div className="flex flex-wrap justify-center gap-2">
            {(['daily', 'weekly', 'monthly', 'yearly'] as const).map((range) => (
              <motion.button
                key={range}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTimeRange(range)}
                className={`px-6 py-2 rounded-lg font-medium transition-all capitalize ${
                  timeRange === range
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {range}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Improvement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {improvementStats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="card p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 ${stat.bgColor} rounded-lg`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.change}</div>
                </div>
              </div>
              <h3 className="font-semibold text-gray-700">{stat.title}</h3>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Stress Level Trend */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
                <LineChart className="w-5 h-5 text-primary-600" />
                <span>Stress Level Trend</span>
              </h2>
              <div className="flex items-center space-x-2 text-sm text-green-600">
                <TrendingDown className="w-4 h-4" />
                <span>Improving</span>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsLineChart data={stressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                  <YAxis domain={[0, 10]} stroke="#6b7280" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="stress" 
                    stroke="#ef4444" 
                    strokeWidth={3}
                    dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#ef4444', strokeWidth: 2 }}
                  />
                </RechartsLineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Wellness Activities */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="card p-6"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-primary-600" />
              <span>Wellness Activities Impact</span>
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={wellnessActivities}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {wellnessActivities.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {wellnessActivities.map((activity, index) => (
                <div key={activity.name} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: activity.color }}
                  ></div>
                  <span className="text-sm text-gray-600">{activity.name}</span>
                  <span className="text-sm font-medium text-gray-800">{activity.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Wellness Progress Chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="card p-6 mb-8"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
            <Activity className="w-5 h-5 text-primary-600" />
            <span>Wellness Activities Progress</span>
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar dataKey="meditation" fill="#8B5CF6" name="Meditation (min)" radius={[2, 2, 0, 0]} />
                <Bar dataKey="sleep" fill="#06B6D4" name="Sleep (hours)" radius={[2, 2, 0, 0]} />
                <Bar dataKey="music" fill="#10B981" name="Music (min)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Mental Health Insights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          {mentalHealthTips.map((tip, index) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`bg-gradient-to-br ${tip.gradient} rounded-xl p-6 border border-white/50`}
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-white/80 rounded-lg">
                  <tip.icon className="w-6 h-6 text-gray-700" />
                </div>
                <h3 className="font-bold text-gray-800">{tip.title}</h3>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                {tip.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stress Reduction Journey */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="card p-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center space-x-2">
            <Target className="w-6 h-6 text-primary-600" />
            <span>Your Stress Reduction Journey</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Meditation Impact */}
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <Brain className="w-10 h-10 text-purple-600" />
              </motion.div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Meditation</h3>
              <div className="text-3xl font-bold text-purple-600 mb-2">-25%</div>
              <p className="text-gray-600 text-sm">
                Stress reduction through daily 10-minute meditation sessions
              </p>
            </div>

            {/* Sleep Impact */}
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <Moon className="w-10 h-10 text-blue-600" />
              </motion.div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Quality Sleep</h3>
              <div className="text-3xl font-bold text-blue-600 mb-2">-18%</div>
              <p className="text-gray-600 text-sm">
                Stress reduction from maintaining 7-8 hours of sleep
              </p>
            </div>

            {/* Music Impact */}
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <Music className="w-10 h-10 text-green-600" />
              </motion.div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Relaxing Music</h3>
              <div className="text-3xl font-bold text-green-600 mb-2">-15%</div>
              <p className="text-gray-600 text-sm">
                Stress reduction from listening to calming music daily
              </p>
            </div>
          </div>

          {/* Progress Timeline */}
          <div className="mt-12 pt-8 border-t border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-6 text-center">
              Your Progress Timeline
            </h3>
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-200 to-primary-400"></div>
              
              {[
                { week: 'Week 1', stress: 8.5, activity: 'Started meditation practice' },
                { week: 'Week 2', stress: 7.8, activity: 'Improved sleep schedule' },
                { week: 'Week 3', stress: 7.2, activity: 'Added relaxing music routine' },
                { week: 'Week 4', stress: 6.1, activity: 'Consistent wellness habits' }
              ].map((milestone, index) => (
                <motion.div
                  key={milestone.week}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className={`relative flex items-center mb-8 ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="bg-white rounded-lg p-4 shadow-lg border border-gray-100">
                      <div className="font-bold text-gray-800">{milestone.week}</div>
                      <div className="text-sm text-gray-600 mb-2">{milestone.activity}</div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">Stress Level:</span>
                        <span className="font-bold text-primary-600">{milestone.stress}/10</span>
                      </div>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Mental Health Tips */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Science-Backed Wellness Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mentalHealthTips.map((tip, index) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`bg-gradient-to-br ${tip.gradient} rounded-xl p-6 border border-white/50`}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-white/80 rounded-lg">
                    <tip.icon className="w-6 h-6 text-gray-700" />
                  </div>
                  <h3 className="font-bold text-gray-800">{tip.title}</h3>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {tip.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StatsPage;