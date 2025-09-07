import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import mental from "../assets/mental.webp";
import {
  Brain,
  Users,
  Shield,
  Clock,
  Star,
  BookOpen,
  Heart,
  CheckCircle,
  ChevronRight,
  Quote,
} from "lucide-react";

const HomePage: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: "Stress Assessments",
      description:
        "Comprehensive evaluation tools to identify and track your stress levels across different life areas.",
      color: "from-pastel-blue to-blue-100",
    },
    {
      icon: Users,
      title: "Community Support",
      description:
        "Connect with peers who understand your challenges and share experiences in a safe environment.",
      color: "from-pastel-mint to-green-100",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description:
        "Your mental health data is completely secure and confidential with enterprise-level protection.",
      color: "from-pastel-lavender to-purple-100",
    },
    {
      icon: Clock,
      title: "24/7 Resources",
      description:
        "Access mental health tools, resources, and support whenever you need them, day or night.",
      color: "from-pastel-peach to-orange-100",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Graduate Student",
      content:
        "MindCare helped me manage my anxiety during thesis writing. The stress assessments really opened my eyes to patterns I never noticed.",
      avatar:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      rating: 5,
    },
    {
      name: "Marcus Johnson",
      role: "Undergraduate",
      content:
        "The community feature is amazing. Knowing I'm not alone in my struggles has made such a difference in my mental health journey.",
      avatar:
        "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "PhD Candidate",
      content:
        "The resources and tools are incredibly helpful. I use the platform daily to check in with my mental health and find new coping strategies.",
      avatar:
        "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2",
      rating: 5,
    },
  ];

  const stats = [
    { number: "10K+", label: "Students Supported" },
    { number: "95%", label: "Report Improvement" },
    { number: "24/7", label: "Available Support" },
    { number: "500+", label: "Universities" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pastel-blue via-pastel-lavender to-pastel-mint min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6">
                Your Mental Health{" "}
                <span className="text-primary-600">Matters</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                A comprehensive platform designed specifically for students in
                higher education. Get personalized stress assessments, connect
                with supportive communities, and access professional mental
                health resources.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/signup" className="btn-primary text-center">
                  Get Started
                </Link>
                <a
                  href="https://en.wikipedia.org/wiki/Mental_health"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-center"
                >
                  Learn More
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-2xl shadow-2xl overflow-hidden">
                <img
                  // src="mindscape.jpg"
                  src={mental}
                  alt="MindScape Platform"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-200 rounded-full opacity-60"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-200 rounded-full opacity-40"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Comprehensive Mental Health Support
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform combines evidence-based assessments, peer support,
              and professional resources to create a holistic approach to
              student mental wellness.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="card p-8"
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center mb-6`}
                >
                  <feature.icon className="w-6 h-6 text-gray-700" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Stories from Our Community
            </h2>
            <p className="text-xl text-gray-600">
              Real experiences from students who found support through MindCare
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-8 relative"
              >
                <Quote className="w-8 h-8 text-primary-200 mb-4" />
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-800">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                <div className="flex mt-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Take Control of Your Mental Health?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of students who are already improving their
              well-being with MindScape.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/signup"
                className="bg-white text-primary-600 font-medium py-4 px-8 rounded-lg hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 focus:ring-4 focus:ring-white/20"
              >
                Start Your Journey
              </Link>
              <Link
                to="https://en.wikipedia.org/wiki/Mental_health"
                className="border-2 border-white text-white font-medium py-4 px-8 rounded-lg hover:bg-white/10 transition-all duration-200 transform hover:scale-105 focus:ring-4 focus:ring-white/20"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

