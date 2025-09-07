import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  MessageCircle, 
  Users, 
  Star, 
  Calendar, 
  Clock, 
  Video, 
  User,
  Stethoscope,
  Heart,
  ExternalLink,
  Filter,
  MapPin,
  UserCheck
} from 'lucide-react';

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  avatar: string;
  rating: number;
  totalReviews: number;
  isOnline: boolean;
  experience: string;
  languages: string[];
}

interface CommunitySession {
  id: string;
  title: string;
  doctor: Doctor;
  date: string;
  time: string;
  duration: string;
  participants: number;
  maxParticipants: number;
  zoomLink: string;
  description: string;
  tags: string[];
  type: 'group-therapy' | 'workshop' | 'support-group' | 'q-and-a';
}

const SessionsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'personal' | 'community'>('personal');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('all');

  const doctors: Doctor[] = [
    {
      id: '1',
      name: 'Dr. Sarah Mitchell',
      specialization: 'Clinical Psychology',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      rating: 4.9,
      totalReviews: 127,
      isOnline: true,
      experience: '8 years',
      languages: ['English', 'Hindi']
    },
    {
      id: '2',
      name: 'Dr. Rajesh Kumar',
      specialization: 'Psychiatry',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      rating: 4.8,
      totalReviews: 89,
      isOnline: false,
      experience: '12 years',
      languages: ['English', 'Hindi', 'Urdu']
    },
    {
      id: '3',
      name: 'Dr. Priya Sharma',
      specialization: 'Counseling Psychology',
      avatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      rating: 4.7,
      totalReviews: 156,
      isOnline: true,
      experience: '6 years',
      languages: ['English', 'Hindi', 'Kashmiri']
    },
    {
      id: '4',
      name: 'Dr. Ahmed Hassan',
      specialization: 'Behavioral Therapy',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      rating: 4.6,
      totalReviews: 73,
      isOnline: true,
      experience: '5 years',
      languages: ['English', 'Urdu', 'Hindi']
    }
  ];

  const communitySessions: CommunitySession[] = [
    {
      id: '1',
      title: 'Managing Exam Anxiety - Group Session',
      doctor: doctors[0],
      date: '2025-01-20',
      time: '6:00 PM',
      duration: '60 minutes',
      participants: 23,
      maxParticipants: 50,
      zoomLink: 'https://zoom.us/j/123456789',
      description: 'Interactive group session focusing on practical techniques to manage exam stress and anxiety.',
      tags: ['exam-stress', 'anxiety', 'coping-strategies'],
      type: 'group-therapy'
    },
    {
      id: '2',
      title: 'Student Mental Health Q&A',
      doctor: doctors[1],
      date: '2025-01-22',
      time: '7:30 PM',
      duration: '90 minutes',
      participants: 41,
      maxParticipants: 60,
      zoomLink: 'https://zoom.us/j/987654321',
      description: 'Open Q&A session where students can ask questions about mental health, stress management, and wellness.',
      tags: ['q-and-a', 'mental-health', 'wellness'],
      type: 'q-and-a'
    },
    {
      id: '3',
      title: 'Mindfulness Workshop for Students',
      doctor: doctors[2],
      date: '2025-01-25',
      time: '5:00 PM',
      duration: '75 minutes',
      participants: 18,
      maxParticipants: 40,
      zoomLink: 'https://zoom.us/j/456789123',
      description: 'Learn mindfulness techniques specifically designed for students to improve focus and reduce stress.',
      tags: ['mindfulness', 'meditation', 'focus'],
      type: 'workshop'
    },
    {
      id: '4',
      title: 'Peer Support Circle',
      doctor: doctors[3],
      date: '2025-01-28',
      time: '8:00 PM',
      duration: '60 minutes',
      participants: 12,
      maxParticipants: 30,
      zoomLink: 'https://zoom.us/j/789123456',
      description: 'Safe space for students to share experiences and support each other under professional guidance.',
      tags: ['peer-support', 'sharing', 'community'],
      type: 'support-group'
    }
  ];

  const specializations = [
    { value: 'all', label: 'All Specializations' },
    { value: 'Clinical Psychology', label: 'Clinical Psychology' },
    { value: 'Psychiatry', label: 'Psychiatry' },
    { value: 'Counseling Psychology', label: 'Counseling Psychology' },
    { value: 'Behavioral Therapy', label: 'Behavioral Therapy' }
  ];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = selectedSpecialization === 'all' || doctor.specialization === selectedSpecialization;
    return matchesSearch && matchesSpecialization;
  });

  const handleStartChat = (doctor: Doctor) => {
    alert(`Starting private chat with ${doctor.name}. This feature will redirect to a secure chat interface.`);
  };

  const handleJoinSession = (session: CommunitySession) => {
    window.open(session.zoomLink, '_blank');
  };

  const getSessionTypeColor = (type: string) => {
    switch (type) {
      case 'group-therapy': return 'bg-blue-100 text-blue-700';
      case 'workshop': return 'bg-green-100 text-green-700';
      case 'support-group': return 'bg-purple-100 text-purple-700';
      case 'q-and-a': return 'bg-orange-100 text-orange-700';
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
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Mental Health Sessions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with mental health professionals through private consultations or join community sessions
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-8"
        >
          <div className="bg-white rounded-xl p-2 shadow-lg border border-gray-100">
            <div className="flex space-x-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('personal')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'personal'
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                <MessageCircle className="w-5 h-5" />
                <span>Personal Sessions</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('community')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'community'
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
                }`}
              >
                <Users className="w-5 h-5" />
                <span>Community Sessions</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Personal Sessions Tab */}
        {activeTab === 'personal' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Search and Filter */}
            <div className="card p-6 mb-8">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search doctors by name or specialization..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all duration-200"
                  />
                </div>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <select
                    value={selectedSpecialization}
                    onChange={(e) => setSelectedSpecialization(e.target.value)}
                    className="pl-10 pr-8 py-3 border border-gray-200 rounded-lg focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all duration-200 bg-white min-w-[200px]"
                  >
                    {specializations.map(spec => (
                      <option key={spec.value} value={spec.value}>
                        {spec.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Doctors Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDoctors.map((doctor, index) => (
                <motion.div
                  key={doctor.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card p-6 relative"
                >
                  {/* Online Status */}
                  <div className={`absolute top-4 right-4 w-3 h-3 rounded-full ${
                    doctor.isOnline ? 'bg-green-500' : 'bg-gray-400'
                  }`}></div>

                  <div className="text-center mb-4">
                    <img
                      src={doctor.avatar}
                      alt={doctor.name}
                      className="w-20 h-20 rounded-full object-cover mx-auto mb-3"
                    />
                    <h3 className="text-xl font-bold text-gray-800 mb-1">
                      {doctor.name}
                    </h3>
                    <p className="text-primary-600 font-medium mb-2">
                      {doctor.specialization}
                    </p>
                    <div className="flex items-center justify-center space-x-1 mb-2">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="font-semibold text-gray-800">{doctor.rating}</span>
                      <span className="text-gray-500 text-sm">({doctor.totalReviews} reviews)</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Stethoscope className="w-4 h-4" />
                      <span>{doctor.experience} experience</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{doctor.languages.join(', ')}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <UserCheck className="w-4 h-4" />
                      <span className={doctor.isOnline ? 'text-green-600' : 'text-gray-500'}>
                        {doctor.isOnline ? 'Available now' : 'Offline'}
                      </span>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleStartChat(doctor)}
                    disabled={!doctor.isOnline}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center space-x-2 ${
                      doctor.isOnline
                        ? 'bg-primary-600 text-white hover:bg-primary-700'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{doctor.isOnline ? 'Start Private Chat' : 'Currently Offline'}</span>
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Community Sessions Tab */}
        {activeTab === 'community' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {communitySessions.map((session, index) => (
                <motion.div
                  key={session.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card p-6"
                >
                  {/* Session Type Badge */}
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium mb-4 ${getSessionTypeColor(session.type)}`}>
                    {session.type.replace('-', ' ').toUpperCase()}
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {session.title}
                  </h3>

                  {/* Doctor Info */}
                  <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
                    <img
                      src={session.doctor.avatar}
                      alt={session.doctor.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-gray-800">{session.doctor.name}</div>
                      <div className="text-sm text-gray-600">{session.doctor.specialization}</div>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{session.doctor.rating}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {session.description}
                  </p>

                  {/* Session Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(session.date).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{session.time} ({session.duration})</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{session.participants}/{session.maxParticipants} participants</span>
                      {session.maxParticipants - session.participants <= 10 && (
                        <span className="text-orange-600 font-medium">
                          ({session.maxParticipants - session.participants} spots left)
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {session.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Join Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleJoinSession(session)}
                    disabled={session.participants >= session.maxParticipants}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center space-x-2 ${
                      session.participants >= session.maxParticipants
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-primary-600 text-white hover:bg-primary-700'
                    }`}
                  >
                    {session.participants >= session.maxParticipants ? (
                      <>
                        <Users className="w-4 h-4" />
                        <span>Session Full</span>
                      </>
                    ) : (
                      <>
                        <Video className="w-4 h-4" />
                        <span>Join Session</span>
                        <ExternalLink className="w-4 h-4" />
                      </>
                    )}
                  </motion.button>
                </motion.div>
              ))}
            </div>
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
            Why Choose Our Sessions?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-6">
              <MessageCircle className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-800 mb-2">Private & Secure</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                All personal sessions are completely confidential with end-to-end encryption and HIPAA compliance.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-xl p-6">
              <Users className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-800 mb-2">Community Support</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Join group sessions with peers facing similar challenges, guided by experienced professionals.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-6">
              <Heart className="w-8 h-8 text-purple-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-800 mb-2">Expert Care</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Connect with licensed mental health professionals with specialized experience in student wellness.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SessionsPage;