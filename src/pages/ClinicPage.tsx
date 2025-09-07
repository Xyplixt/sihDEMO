import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  Star, 
  Clock,
  User,
  Stethoscope,
  Phone,
  Globe,
  CheckCircle,
  ExternalLink
} from 'lucide-react';

interface Doctor {
  id: string;
  name: string;
  photo: string;
  specialization: string;
  experience: string;
  rating: number;
  totalReviews: number;
  gender: 'male' | 'female';
  location: string;
  languages: string[];
  availableSlots: string[];
  nextAvailable: string;
  consultationFee: number;
  clinicName: string;
  clinicAddress: string;
  phone: string;
  isOnline: boolean;
}

const ClinicPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGender, setSelectedGender] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [bookedAppointments, setBookedAppointments] = useState<string[]>([]);

  const doctors: Doctor[] = [
    {
      id: '1',
      name: 'Dr. Priya Sharma',
      photo: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
      specialization: 'Clinical Psychology',
      experience: '8 years',
      rating: 4.9,
      totalReviews: 156,
      gender: 'female',
      location: 'Srinagar',
      languages: ['English', 'Hindi', 'Kashmiri'],
      availableSlots: ['10:00 AM', '2:00 PM', '4:00 PM'],
      nextAvailable: '2025-01-20',
      consultationFee: 800,
      clinicName: 'Mind Wellness Center',
      clinicAddress: 'Lal Chowk, Srinagar, J&K',
      phone: '+91-194-2501234',
      isOnline: true
    },
    {
      id: '2',
      name: 'Dr. Rajesh Kumar',
      photo: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
      specialization: 'Psychiatry',
      experience: '12 years',
      rating: 4.8,
      totalReviews: 203,
      gender: 'male',
      location: 'Jammu',
      languages: ['English', 'Hindi', 'Urdu'],
      availableSlots: ['9:00 AM', '11:00 AM', '3:00 PM'],
      nextAvailable: '2025-01-21',
      consultationFee: 1200,
      clinicName: 'Jammu Mental Health Clinic',
      clinicAddress: 'Gandhi Nagar, Jammu, J&K',
      phone: '+91-191-2345678',
      isOnline: false
    },
    {
      id: '3',
      name: 'Dr. Sarah Mitchell',
      photo: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
      specialization: 'Counseling Psychology',
      experience: '6 years',
      rating: 4.7,
      totalReviews: 127,
      gender: 'female',
      location: 'Srinagar',
      languages: ['English', 'Hindi'],
      availableSlots: ['11:00 AM', '1:00 PM', '5:00 PM'],
      nextAvailable: '2025-01-22',
      consultationFee: 700,
      clinicName: 'Valley Counseling Center',
      clinicAddress: 'Residency Road, Srinagar, J&K',
      phone: '+91-194-2567890',
      isOnline: true
    },
    {
      id: '4',
      name: 'Dr. Ahmed Hassan',
      photo: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
      specialization: 'Behavioral Therapy',
      experience: '5 years',
      rating: 4.6,
      totalReviews: 89,
      gender: 'male',
      location: 'Jammu',
      languages: ['English', 'Urdu', 'Hindi'],
      availableSlots: ['10:00 AM', '12:00 PM', '4:00 PM'],
      nextAvailable: '2025-01-23',
      consultationFee: 600,
      clinicName: 'Healing Minds Clinic',
      clinicAddress: 'Tawi Bridge, Jammu, J&K',
      phone: '+91-191-3456789',
      isOnline: true
    },
    {
      id: '5',
      name: 'Dr. Meera Devi',
      photo: 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
      specialization: 'Child Psychology',
      experience: '10 years',
      rating: 4.9,
      totalReviews: 178,
      gender: 'female',
      location: 'Anantnag',
      languages: ['English', 'Hindi', 'Kashmiri', 'Urdu'],
      availableSlots: ['9:00 AM', '2:00 PM', '6:00 PM'],
      nextAvailable: '2025-01-24',
      consultationFee: 900,
      clinicName: 'Child Care Psychology Center',
      clinicAddress: 'Main Market, Anantnag, J&K',
      phone: '+91-1932-234567',
      isOnline: false
    },
    {
      id: '6',
      name: 'Dr. Arjun Singh',
      photo: 'https://images.pexels.com/photos/612608/pexels-photo-612608.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
      specialization: 'Addiction Counseling',
      experience: '7 years',
      rating: 4.5,
      totalReviews: 94,
      gender: 'male',
      location: 'Udhampur',
      languages: ['English', 'Hindi', 'Dogri'],
      availableSlots: ['8:00 AM', '1:00 PM', '5:00 PM'],
      nextAvailable: '2025-01-25',
      consultationFee: 750,
      clinicName: 'Recovery Path Clinic',
      clinicAddress: 'Hospital Road, Udhampur, J&K',
      phone: '+91-1992-345678',
      isOnline: true
    }
  ];

  const genderOptions = [
    { value: 'all', label: 'All Genders' },
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' }
  ];

  const locationOptions = [
    { value: 'all', label: 'All Locations' },
    { value: 'Srinagar', label: 'Srinagar' },
    { value: 'Jammu', label: 'Jammu' },
    { value: 'Anantnag', label: 'Anantnag' },
    { value: 'Udhampur', label: 'Udhampur' }
  ];

  const languageOptions = [
    { value: 'all', label: 'All Languages' },
    { value: 'English', label: 'English' },
    { value: 'Hindi', label: 'Hindi' },
    { value: 'Kashmiri', label: 'Kashmiri' },
    { value: 'Urdu', label: 'Urdu' },
    { value: 'Dogri', label: 'Dogri' }
  ];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.clinicName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGender = selectedGender === 'all' || doctor.gender === selectedGender;
    const matchesLocation = selectedLocation === 'all' || doctor.location === selectedLocation;
    const matchesLanguage = selectedLanguage === 'all' || doctor.languages.includes(selectedLanguage);
    
    return matchesSearch && matchesGender && matchesLocation && matchesLanguage;
  });

  const handleBookAppointment = (doctorId: string) => {
    if (bookedAppointments.includes(doctorId)) {
      setBookedAppointments(prev => prev.filter(id => id !== doctorId));
      alert('Appointment cancelled successfully!');
    } else {
      setBookedAppointments(prev => [...prev, doctorId]);
      alert('Appointment booked successfully! You will receive confirmation details soon.');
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
            Find Mental Health Clinics
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with qualified mental health professionals in Jammu & Kashmir
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card p-6 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search */}
            <div className="lg:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search doctors, clinics, or specializations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all duration-200"
              />
            </div>

            {/* Gender Filter */}
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedGender}
                onChange={(e) => setSelectedGender(e.target.value)}
                className="w-full pl-10 pr-8 py-3 border border-gray-200 rounded-lg focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all duration-200 bg-white appearance-none"
              >
                {genderOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full pl-10 pr-8 py-3 border border-gray-200 rounded-lg focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all duration-200 bg-white appearance-none"
              >
                {locationOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Language Filter */}
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="w-full pl-10 pr-8 py-3 border border-gray-200 rounded-lg focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all duration-200 bg-white appearance-none"
              >
                {languageOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Filters Display */}
          {(selectedGender !== 'all' || selectedLocation !== 'all' || selectedLanguage !== 'all' || searchTerm) && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-sm text-gray-500">Active filters:</span>
                {searchTerm && (
                  <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                    Search: "{searchTerm}"
                  </span>
                )}
                {selectedGender !== 'all' && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                    Gender: {genderOptions.find(g => g.value === selectedGender)?.label}
                  </span>
                )}
                {selectedLocation !== 'all' && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    Location: {selectedLocation}
                  </span>
                )}
                {selectedLanguage !== 'all' && (
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                    Language: {selectedLanguage}
                  </span>
                )}
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedGender('all');
                    setSelectedLocation('all');
                    setSelectedLanguage('all');
                  }}
                  className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm hover:bg-gray-200 transition-colors"
                >
                  Clear all
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <p className="text-gray-600">
            Found {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} matching your criteria
          </p>
        </motion.div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredDoctors.map((doctor, index) => {
            const isBooked = bookedAppointments.includes(doctor.id);
            
            return (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card p-6 relative overflow-hidden"
              >
                {/* Online Status Indicator */}
                {doctor.isOnline && (
                  <div className="absolute top-4 right-4 flex items-center space-x-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Online</span>
                  </div>
                )}

                <div className="flex flex-col md:flex-row gap-6">
                  {/* Doctor Photo */}
                  <div className="flex-shrink-0">
                    <img
                      src={doctor.photo}
                      alt={doctor.name}
                      className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover shadow-lg mx-auto md:mx-0"
                    />
                  </div>

                  {/* Doctor Info */}
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-xl font-bold text-gray-800 mb-1">
                      {doctor.name}
                    </h3>
                    <p className="text-primary-600 font-medium mb-2">
                      {doctor.specialization}
                    </p>
                    
                    {/* Rating and Experience */}
                    <div className="flex items-center justify-center md:justify-start space-x-4 mb-3">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="font-semibold text-gray-800">{doctor.rating}</span>
                        <span className="text-gray-500 text-sm">({doctor.totalReviews} reviews)</span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-600">
                        <Stethoscope className="w-4 h-4" />
                        <span className="text-sm">{doctor.experience}</span>
                      </div>
                    </div>

                    {/* Clinic Info */}
                    <div className="space-y-2 mb-4 text-sm text-gray-600">
                      <div className="flex items-center justify-center md:justify-start space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{doctor.clinicName}, {doctor.location}</span>
                      </div>
                      <div className="flex items-center justify-center md:justify-start space-x-2">
                        <Phone className="w-4 h-4" />
                        <span>{doctor.phone}</span>
                      </div>
                      <div className="flex items-center justify-center md:justify-start space-x-2">
                        <Globe className="w-4 h-4" />
                        <span>{doctor.languages.join(', ')}</span>
                      </div>
                    </div>

                    {/* Consultation Fee */}
                    <div className="mb-4">
                      <span className="text-lg font-bold text-green-600">
                        ₹{doctor.consultationFee}
                      </span>
                      <span className="text-gray-500 text-sm ml-1">per consultation</span>
                    </div>

                    {/* Availability */}
                    <div className="mb-6">
                      <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">
                          Next available: {new Date(doctor.nextAvailable).toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                        {doctor.availableSlots.slice(0, 3).map((slot, slotIndex) => (
                          <span
                            key={slotIndex}
                            className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium"
                          >
                            {slot}
                          </span>
                        ))}
                        {doctor.availableSlots.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                            +{doctor.availableSlots.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Book Appointment Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleBookAppointment(doctor.id)}
                      className={`w-full py-3 px-6 rounded-lg font-medium transition-all flex items-center justify-center space-x-2 ${
                        isBooked
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : 'bg-primary-600 text-white hover:bg-primary-700'
                      }`}
                    >
                      {isBooked ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>Appointment Booked</span>
                        </>
                      ) : (
                        <>
                          <Calendar className="w-4 h-4" />
                          <span>Book Appointment</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredDoctors.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-gray-500 mb-4 text-lg">
              No doctors found matching your criteria.
            </div>
            <p className="text-gray-400 mb-6">
              Try adjusting your filters or search terms.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedGender('all');
                setSelectedLocation('all');
                setSelectedLanguage('all');
              }}
              className="btn-secondary"
            >
              Clear All Filters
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
            Why Choose Our Partner Clinics?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-6">
              <Stethoscope className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-800 mb-2">Qualified Professionals</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                All our partner doctors are licensed mental health professionals with verified credentials and experience.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-xl p-6">
              <MapPin className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-800 mb-2">Convenient Locations</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Find mental health support close to you across major cities and towns in Jammu & Kashmir.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-6">
              <Clock className="w-8 h-8 text-purple-600 mb-4" />
              <h3 className="text-lg font-bold text-gray-800 mb-2">Flexible Scheduling</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Book appointments that fit your schedule with both in-person and online consultation options.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ClinicPage;