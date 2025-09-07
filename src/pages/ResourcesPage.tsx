import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Download, Volume2, Waves, Snowflake, Flame, Brain, Bot as Lotus } from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  description: string;
  duration?: string;
  thumbnail: string;
  downloadUrl: string;
  category: 'meditation' | 'sounds' | 'yoga';
}

const ResourcesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'meditation' | 'sounds' | 'yoga'>('meditation');

  const resources: Record<string, Resource[]> = {
    meditation: [
      {
        id: 'med1',
        title: 'Beginner\'s Guide to Mindfulness',
        description: 'Learn the fundamentals of mindfulness meditation with simple breathing techniques.',
        duration: '10 min',
        thumbnail: 'https://images.pexels.com/photos/3823495/pexels-photo-3823495.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
        downloadUrl: '#',
        category: 'meditation'
      },
      {
        id: 'med2',
        title: 'Stress Relief Meditation',
        description: 'Guided meditation specifically designed to reduce academic stress and anxiety.',
        duration: '15 min',
        thumbnail: 'https://images.pexels.com/photos/3760069/pexels-photo-3760069.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
        downloadUrl: '#',
        category: 'meditation'
      },
      {
        id: 'med3',
        title: 'Body Scan Relaxation',
        description: 'Progressive muscle relaxation technique to release physical tension.',
        duration: '20 min',
        thumbnail: 'https://images.pexels.com/photos/4473775/pexels-photo-4473775.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
        downloadUrl: '#',
        category: 'meditation'
      },
      {
        id: 'med4',
        title: 'Focus Enhancement Meditation',
        description: 'Improve concentration and mental clarity for better study sessions.',
        duration: '12 min',
        thumbnail: 'https://images.pexels.com/photos/3771792/pexels-photo-3771792.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
        downloadUrl: '#',
        category: 'meditation'
      }
    ],
    sounds: [
      {
        id: 'sound1',
        title: 'Crackling Bonfire',
        description: 'Warm, comforting sounds of a crackling campfire to help you relax and focus.',
        duration: '60 min',
        thumbnail: 'https://images.pexels.com/photos/1749900/pexels-photo-1749900.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
        downloadUrl: '#',
        category: 'sounds'
      },
      {
        id: 'sound2',
        title: 'Gentle Rain Sounds',
        description: 'Soothing rainfall sounds perfect for studying, sleeping, or meditation.',
        duration: '45 min',
        thumbnail: 'https://images.pexels.com/photos/1463917/pexels-photo-1463917.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
        downloadUrl: '#',
        category: 'sounds'
      },
      {
        id: 'sound3',
        title: 'Peaceful Snowfall',
        description: 'Quiet, serene sounds of falling snow creating a calm winter atmosphere.',
        duration: '30 min',
        thumbnail: 'https://images.pexels.com/photos/1571442/pexels-photo-1571442.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
        downloadUrl: '#',
        category: 'sounds'
      },
      {
        id: 'sound4',
        title: 'Ocean Waves',
        description: 'Rhythmic ocean waves to promote deep relaxation and stress relief.',
        duration: '50 min',
        thumbnail: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
        downloadUrl: '#',
        category: 'sounds'
      }
    ],
    yoga: [
      {
        id: 'yoga1',
        title: 'Morning Yoga Flow',
        description: 'Energizing yoga sequence to start your day with clarity and focus.',
        duration: '25 min',
        thumbnail: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
        downloadUrl: '#',
        category: 'yoga'
      },
      {
        id: 'yoga2',
        title: 'Stress Relief Yoga',
        description: 'Gentle yoga poses designed to release tension and reduce stress.',
        duration: '30 min',
        thumbnail: 'https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
        downloadUrl: '#',
        category: 'yoga'
      },
      {
        id: 'yoga3',
        title: 'Evening Relaxation Yoga',
        description: 'Calming yoga routine perfect for unwinding after a long day of studying.',
        duration: '20 min',
        thumbnail: 'https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
        downloadUrl: '#',
        category: 'yoga'
      },
      {
        id: 'yoga4',
        title: 'Desk Yoga for Students',
        description: 'Simple yoga stretches you can do at your desk to relieve study tension.',
        duration: '15 min',
        thumbnail: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
        downloadUrl: '#',
        category: 'yoga'
      }
    ]
  };

  const categories = [
    {
      id: 'meditation' as const,
      name: 'Meditation',
      icon: Brain,
      description: 'Guided meditation videos to reduce stress and improve focus',
      gradient: 'from-purple-100 to-purple-200'
    },
    {
      id: 'sounds' as const,
      name: 'Sounds & Music',
      icon: Volume2,
      description: 'Relaxing ambient sounds for study, sleep, and relaxation',
      gradient: 'from-blue-100 to-blue-200'
    },
    {
      id: 'yoga' as const,
      name: 'Yoga',
      icon: Lotus,
      description: 'Yoga videos for physical wellness and stress relief',
      gradient: 'from-green-100 to-green-200'
    }
  ];

  const getSoundIcon = (title: string) => {
    if (title.toLowerCase().includes('bonfire') || title.toLowerCase().includes('fire')) return Flame;
    if (title.toLowerCase().includes('rain')) return Waves;
    if (title.toLowerCase().includes('snow')) return Snowflake;
    return Volume2;
  };

  const handleDownload = (resource: Resource) => {
    // Simulate download
    console.log(`Downloading: ${resource.title}`);
    alert(`Starting download: ${resource.title}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Wellness Resources
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover meditation guides, relaxing sounds, and yoga practices to support your mental health journey
          </p>
        </motion.div>

        {/* Category Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`p-6 rounded-xl text-left transition-all duration-300 ${
                selectedCategory === category.id
                  ? `bg-gradient-to-br ${category.gradient} border-2 border-white shadow-lg`
                  : 'bg-white border border-gray-200 hover:shadow-lg'
              }`}
            >
              <div className="flex items-center space-x-4 mb-3">
                <div className={`p-3 rounded-lg ${
                  selectedCategory === category.id 
                    ? 'bg-white/80' 
                    : 'bg-gray-100'
                }`}>
                  <category.icon className="w-6 h-6 text-gray-700" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">{category.name}</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                {category.description}
              </p>
            </motion.button>
          ))}
        </motion.div>

        {/* Resources Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 capitalize">
            {selectedCategory} Resources
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources[selectedCategory].map((resource, index) => {
              const SoundIcon = selectedCategory === 'sounds' ? getSoundIcon(resource.title) : null;
              
              return (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card overflow-hidden"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={resource.thumbnail}
                      alt={resource.title}
                      className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center cursor-pointer shadow-lg"
                      >
                        <Play className="w-6 h-6 text-gray-700 ml-1" />
                      </motion.div>
                    </div>
                    
                    {/* Duration Badge */}
                    {resource.duration && (
                      <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">
                        {resource.duration}
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-3">
                      {selectedCategory === 'meditation' && <Brain className="w-5 h-5 text-purple-600" />}
                      {selectedCategory === 'sounds' && SoundIcon && <SoundIcon className="w-5 h-5 text-blue-600" />}
                      {selectedCategory === 'yoga' && <Lotus className="w-5 h-5 text-green-600" />}
                      <span className="text-sm font-medium text-gray-500 capitalize">
                        {selectedCategory}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-3">
                      {resource.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {resource.description}
                    </p>
                    
                    <div className="flex space-x-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 btn-primary flex items-center justify-center space-x-2"
                      >
                        <Play className="w-4 h-4" />
                        <span>Play</span>
                      </motion.button>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDownload(resource)}
                        className="btn-secondary flex items-center space-x-2"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download</span>
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Why These Resources Work
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-6">
              <Brain className="w-8 h-8 text-purple-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-800 mb-2">Meditation Benefits</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Regular meditation reduces cortisol levels by 23%, improves focus by 40%, and enhances emotional regulation.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-6">
              <Volume2 className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-800 mb-2">Sound Therapy</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Ambient sounds lower blood pressure, reduce anxiety by 65%, and improve concentration during study sessions.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-xl p-6">
              <Lotus className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-800 mb-2">Yoga Practice</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Yoga reduces stress hormones by 30%, improves flexibility, and enhances mind-body connection for better wellness.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ResourcesPage;