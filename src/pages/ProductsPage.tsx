import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, BookOpen, Headphones, Video, ExternalLink, Star } from 'lucide-react';
import { Product } from '../types';

const ProductsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products: Product[] = [
    {
      id: '1',
      title: 'Mindfulness for Students',
      description: 'A comprehensive guide to mindfulness practices specifically designed for academic stress management.',
      imageUrl: 'https://images.pexels.com/photos/3760069/pexels-photo-3760069.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      price: 19.99,
      category: 'books',
      link: '#',
      featured: true
    },
    {
      id: '2',
      title: 'Study Stress Relief Meditation',
      description: 'Guided meditation sessions designed to reduce exam anxiety and improve focus during study sessions.',
      imageUrl: 'https://images.pexels.com/photos/3823495/pexels-photo-3823495.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      category: 'audio',
      link: '#',
      featured: false
    },
    {
      id: '3',
      title: 'Time Management Masterclass',
      description: 'Video course covering proven techniques for managing academic workload and reducing overwhelm.',
      imageUrl: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      price: 49.99,
      category: 'courses',
      link: '#',
      featured: true
    },
    {
      id: '4',
      title: 'Sleep Hygiene for Students',
      description: 'Evidence-based strategies for improving sleep quality and establishing healthy sleep patterns.',
      imageUrl: 'https://images.pexels.com/photos/3771792/pexels-photo-3771792.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      price: 12.99,
      category: 'books',
      link: '#',
      featured: false
    },
    {
      id: '5',
      title: 'Anxiety Relief Breathing Exercises',
      description: 'Professional-led breathing exercises and techniques for managing anxiety and panic attacks.',
      imageUrl: 'https://images.pexels.com/photos/4473775/pexels-photo-4473775.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      category: 'audio',
      link: '#',
      featured: false
    },
    {
      id: '6',
      title: 'Building Resilience Workshop',
      description: 'Interactive workshop series focused on developing emotional resilience and coping strategies.',
      imageUrl: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      price: 79.99,
      category: 'workshops',
      link: '#',
      featured: true
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'books', label: 'Books & Guides' },
    { value: 'audio', label: 'Audio & Meditation' },
    { value: 'courses', label: 'Online Courses' },
    { value: 'workshops', label: 'Workshops' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'books': return BookOpen;
      case 'audio': return Headphones;
      case 'courses': return Video;
      case 'workshops': return Users;
      default: return BookOpen;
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
            Mental Health Resources
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Curated collection of books, courses, and tools to support your mental wellness journey
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all duration-200"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-200 rounded-lg focus:ring-4 focus:ring-primary-200 focus:border-primary-500 transition-all duration-200 bg-white"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => {
            const IconComponent = getCategoryIcon(product.category);
            
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card overflow-hidden relative"
              >
                {product.featured && (
                  <div className="absolute top-4 left-4 z-10 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Featured
                  </div>
                )}
                
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <IconComponent className="w-5 h-5 text-primary-600" />
                    <span className="text-sm font-medium text-primary-600 capitalize">
                      {product.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {product.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    {product.price ? (
                      <div className="text-2xl font-bold text-primary-600">
                        ${product.price}
                      </div>
                    ) : (
                      <div className="text-lg font-semibold text-green-600">
                        Free
                      </div>
                    )}
                    
                    <motion.a
                      href={product.link}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-primary flex items-center space-x-2"
                    >
                      <span>View</span>
                      <ExternalLink className="w-4 h-4" />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-gray-500 mb-4">No resources found matching your criteria.</div>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;