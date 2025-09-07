import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  ExternalLink, 
  Filter,
  Search,
  Building,
  Heart,
  Globe,
  CheckCircle,
  User
} from 'lucide-react';

interface CareEvent {
  id: string;
  name: string;
  organizer: string;
  organizerType: 'institute' | 'ngo' | 'community';
  date: string;
  time: string;
  location?: string;
  onlineLink?: string;
  description: string;
  category: 'workshop' | 'counseling' | 'support-group' | 'awareness' | 'training';
  capacity: number;
  registered: number;
  isOnline: boolean;
  image: string;
  tags: string[];
}

const CareEventsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [registeredEvents, setRegisteredEvents] = useState<string[]>([]);

  const events: CareEvent[] = [
    {
      id: '1',
      name: 'Mental Health Awareness Workshop',
      organizer: 'Kashmir University Psychology Department',
      organizerType: 'institute',
      date: '2025-01-25',
      time: '10:00 AM - 2:00 PM',
      location: 'Kashmir University, Srinagar',
      description: 'Comprehensive workshop on mental health awareness, stress management, and coping strategies for students.',
      category: 'workshop',
      capacity: 100,
      registered: 67,
      isOnline: false,
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      tags: ['stress-management', 'awareness', 'students']
    },
    {
      id: '2',
      name: 'Free Counseling Sessions',
      organizer: 'Helping Hands NGO',
      organizerType: 'ngo',
      date: '2025-01-22',
      time: '9:00 AM - 5:00 PM',
      location: 'Community Center, Jammu',
      description: 'Free individual and group counseling sessions by certified mental health professionals.',
      category: 'counseling',
      capacity: 50,
      registered: 23,
      isOnline: false,
      image: 'https://images.pexels.com/photos/3760069/pexels-photo-3760069.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      tags: ['counseling', 'free', 'professional']
    },
    {
      id: '3',
      name: 'Youth Mental Health Support Group',
      organizer: 'Srinagar Youth Community',
      organizerType: 'community',
      date: '2025-01-28',
      time: '6:00 PM - 8:00 PM',
      onlineLink: 'https://meet.google.com/abc-defg-hij',
      description: 'Peer support group for young adults dealing with anxiety, depression, and life transitions.',
      category: 'support-group',
      capacity: 30,
      registered: 18,
      isOnline: true,
      image: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      tags: ['youth', 'peer-support', 'online']
    },
    {
      id: '4',
      name: 'Mindfulness and Meditation Training',
      organizer: 'NIT Srinagar Wellness Center',
      organizerType: 'institute',
      date: '2025-01-30',
      time: '11:00 AM - 1:00 PM',
      location: 'NIT Srinagar Campus',
      description: 'Learn mindfulness techniques and meditation practices to reduce stress and improve mental well-being.',
      category: 'training',
      capacity: 80,
      registered: 45,
      isOnline: false,
      image: 'https://images.pexels.com/photos/3823495/pexels-photo-3823495.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      tags: ['mindfulness', 'meditation', 'training']
    },
    {
      id: '5',
      name: 'Breaking Mental Health Stigma',
      organizer: 'Mind Matters Kashmir',
      organizerType: 'ngo',
      date: '2025-02-02',
      time: '3:00 PM - 6:00 PM',
      onlineLink: 'https://zoom.us/j/123456789',
      description: 'Online awareness session about breaking mental health stigma in our communities.',
      category: 'awareness',
      capacity: 200,
      registered: 134,
      isOnline: true,
      image: 'https://images.pexels.com/photos/3771792/pexels-photo-3771792.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      tags: ['stigma', 'awareness', 'community']
    },
    {
      id: '6',
      name: 'Student Stress Management Workshop',
      organizer: 'Jammu University Student Council',
      organizerType: 'community',
      date: '2025-02-05',
      time: '2:00 PM - 5:00 PM',
      location: 'Jammu University Auditorium',
      description: 'Interactive workshop focusing on exam stress, time management, and healthy study habits.',
      category: 'workshop',
      capacity: 150,
      registered: 89,
      isOnline: false,
      image: 'https://images.pexels.com/photos/4473775/pexels-photo-4473775.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      tags: ['students', 'exam-stress', 'time-management']
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'workshop', label: 'Workshops' },
    { value: 'counseling', label: 'Counseling' },
    { value: 'support-group', label: 'Support Groups' },
    { value: 'awareness', label: 'Awareness' },
    { value: 'training', label: 'Training' }
  ];

  const organizerTypes = [
    { value: 'all', label: 'All Organizers' },
    { value: 'institute', label: 'Institutes' },
    { value: 'ngo', label: 'NGOs' },
    { value: 'community', label: 'Communities' }
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.organizer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    const matchesType = selectedType === 'all' || event.organizerType === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  });

  const handleRegister = (eventId: string) => {
    if (registeredEvents.includes(eventId)) {
      setRegisteredEvents(prev => prev.filter(id => id !== eventId));
      alert('Registration cancelled successfully!');
    } else {
      setRegisteredEvents(prev => [...prev, eventId]);
      alert('Registration successful! You will receive confirmation details soon.');
    }
  };

  const getOrganizerIcon = (type: string) => {
    switch (type) {
      case 'institute': return Building;
      case 'ngo': return Heart;
      case 'community': return Users;
      default: return Building;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'workshop': return 'bg-blue-100 text-blue-700';
      case 'counseling': return 'bg-green-100 text-green-700';
      case 'support-group': return 'bg-purple-100 text-purple-700';
      case 'awareness': return 'bg-orange-100 text-orange-700';
      case 'training': return 'bg-pink-100 text-pink-700';
      default: return 'bg-gray-100 text-gray-700';
    }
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
            CareEvents in J&K
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover mental health programs, workshops, and support groups organized by institutes, 
            NGOs, and communities across Jammu & Kashmir
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search events, organizers, or descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all duration-200"
              />
            </div>
            
            <div className="flex gap-4">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="pl-10 pr-8 py-3 border border-gray-200 rounded-lg focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all duration-200 bg-white min-w-[150px]"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all duration-200 bg-white min-w-[150px]"
              >
                {organizerTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredEvents.map((event, index) => {
            const OrganizerIcon = getOrganizerIcon(event.organizerType);
            const isRegistered = registeredEvents.includes(event.id);
            const availableSpots = event.capacity - event.registered;
            
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.name}
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  
                  {/* Category Badge */}
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(event.category)}`}>
                    {event.category.replace('-', ' ')}
                  </div>
                  
                  {/* Online/Offline Badge */}
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${
                    event.isOnline ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {event.isOnline ? 'Online' : 'In-Person'}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <OrganizerIcon className="w-5 h-5 text-primary-600" />
                    <span className="text-sm font-medium text-primary-600 capitalize">
                      {event.organizerType}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {event.name}
                  </h3>
                  
                  <p className="text-gray-600 font-medium mb-3">
                    by {event.organizer}
                  </p>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                    {event.description}
                  </p>
                  
                  {/* Event Details */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(event.date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{event.time}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      {event.isOnline ? (
                        <>
                          <Globe className="w-4 h-4" />
                          <span>Online Event</span>
                        </>
                      ) : (
                        <>
                          <MapPin className="w-4 h-4" />
                          <span>{event.location}</span>
                        </>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <User className="w-4 h-4" />
                      <span>{event.registered}/{event.capacity} registered</span>
                      {availableSpots <= 10 && availableSpots > 0 && (
                        <span className="text-orange-600 font-medium">
                          ({availableSpots} spots left)
                        </span>
                      )}
                      {availableSpots === 0 && (
                        <span className="text-red-600 font-medium">(Full)</span>
                      )}
                    </div>
                  </div>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {event.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleRegister(event.id)}
                      disabled={availableSpots === 0 && !isRegistered}
                      className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center space-x-2 ${
                        isRegistered
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : availableSpots === 0
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-primary-600 text-white hover:bg-primary-700'
                      }`}
                    >
                      {isRegistered ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>Registered</span>
                        </>
                      ) : availableSpots === 0 ? (
                        <span>Full</span>
                      ) : (
                        <span>Register</span>
                      )}
                    </motion.button>
                    
                    {event.isOnline && event.onlineLink && (
                      <motion.a
                        href={event.onlineLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="btn-secondary flex items-center space-x-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Join</span>
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredEvents.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-gray-500 mb-4">No events found matching your criteria.</div>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedType('all');
              }}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </motion.div>
        )}

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Why Attend CareEvents?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-6">
              <Building className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-800 mb-2">Professional Support</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Connect with certified mental health professionals and experienced counselors from trusted institutions.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-xl p-6">
              <Heart className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-800 mb-2">Community Care</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Join a supportive community of individuals who understand your challenges and share similar experiences.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-6">
              <Users className="w-8 h-8 text-purple-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-800 mb-2">Local Impact</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Participate in programs specifically designed for the unique cultural and social context of Jammu & Kashmir.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CareEventsPage;