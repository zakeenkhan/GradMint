import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Brain, 
  Award, 
  Clock, 
  Users, 
  ChevronRight,
  CheckCircle,
  Target,
  Code,
  Palette,
  Database,
  Shield,
  Sparkles,
  Download,
  ArrowRight,
  Bot
} from 'lucide-react';
import ScrollButton from '../../components/ScrollButton';

const Learning: React.FC = () => {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);
  const [chatMessages, setChatMessages] = useState<string[]>([]);

  // Learning paths data
  const learningPaths = [
    {
      id: 'web-dev',
      title: 'Web Development',
      description: 'Master modern web technologies',
      icon: Code,
      level: 'Beginner',
      duration: '12 weeks',
      students: '2.5k+',
      color: 'from-blue-500 to-blue-600',
      image: '/api/placeholder/300/200'
    },
    {
      id: 'ai-engineering',
      title: 'AI Engineering',
      description: 'Build intelligent applications',
      icon: Brain,
      level: 'Advanced',
      duration: '16 weeks',
      students: '1.8k+',
      color: 'from-purple-500 to-purple-600',
      image: '/api/placeholder/300/200'
    },
    {
      id: 'ui-ux',
      title: 'UI/UX Design',
      description: 'Create beautiful user experiences',
      icon: Palette,
      level: 'Intermediate',
      duration: '10 weeks',
      students: '3.2k+',
      color: 'from-pink-500 to-pink-600',
      image: '/api/placeholder/300/200'
    },
    {
      id: 'data-science',
      title: 'Data Science',
      description: 'Analyze and visualize data insights',
      icon: Database,
      level: 'Intermediate',
      duration: '14 weeks',
      students: '2.1k+',
      color: 'from-green-500 to-green-600',
      image: '/api/placeholder/300/200'
    },
    {
      id: 'cyber-security',
      title: 'Cyber Security',
      description: 'Protect digital assets and systems',
      icon: Shield,
      level: 'Advanced',
      duration: '18 weeks',
      students: '1.5k+',
      color: 'from-red-500 to-red-600',
      image: '/api/placeholder/300/200'
    },
    {
      id: 'Devops Engineer',
      title: 'Devops Engineer',
      description: 'Devewlop and manage digital assets and systems',
      icon: Brain,
      level: 'Advanced',
      duration: '18 weeks',
      students: '1.5k+',
      color: 'from-blue-500 to-blue-600',
      image: '/api/placeholder/300/200'
    }
  ];

  // Learning ecosystem steps
  const ecosystemSteps = [
    {
      id: 1,
      title: 'AI Assessment',
      description: 'AI learns your interests and skill level',
      icon: Brain,
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 2,
      title: 'Learning Dashboard',
      description: 'Track your progress with personalized insights',
      icon: Target,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 3,
      title: 'Skill Verification',
      description: 'Validate your knowledge through assessments',
      icon: CheckCircle,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 4,
      title: 'Certificate & Jobs',
      description: 'Earn certificates and connect with employers',
      icon: Award,
      color: 'from-mint-500 to-mint-600'
    }
  ];


  // Auto-animate ecosystem steps
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Chat animation effect
  useEffect(() => {
    const messages = [
      "Hi! I'm your AI learning assistant. 👋",
      "What's your passion? Programming, design, or data?",
    ];
    setChatMessages([]);
    messages.forEach((message, index) => {
      setTimeout(() => {
        setChatMessages(prev => [...prev, message]);
      }, index * 1500);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-mint-50 via-white to-blue-50 relative">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-mint-200 rounded-full opacity-30"
            animate={{
              x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
              y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%'
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
        {/* 1. Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="py-12 sm:py-16 text-center relative"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 1, 0]
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-10 right-10 w-20 h-20 bg-mint-200 rounded-full opacity-20"
          />
          
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-poppins font-bold text-gray-900 mb-4 sm:mb-6">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-mint-500 to-blue-600 bg-clip-text text-transparent">
              Learning Journey
            </span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 sm:mb-12 max-w-3xl mx-auto">
            Pick a quick path or browse courses. Short, simple, and focused on your goals.
          </p>

          {/* Two Path Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto mb-10 sm:mb-12">
            {/* AI Assessment Path */}
            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-mint-500 to-blue-600 p-5 sm:p-7 rounded-2xl text-white shadow-xl cursor-pointer flex flex-col"
              onClick={() => navigate('/ai-assessment')}
            >
              <div className="text-center flex-1 flex flex-col">
                <Brain className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4" />
                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-4">Start My Path</h3>
                <p className="text-mint-100 text-sm sm:text-base leading-relaxed line-clamp-4 mb-4 sm:mb-6">
                  Take a quick AI assessment to discover your track and get tailored course picks.
                </p>
                <div className="bg-white/20 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4" />
                    <span>AI-Powered Career Matching</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => { e.stopPropagation(); navigate('/assessment'); }}
                  className="mt-auto w-full bg-white text-mint-600 py-2.5 sm:py-3 rounded-xl font-semibold text-sm sm:text-base hover:bg-mint-50 transition-colors"
                >
                  Take Assessment
                </motion.button>
              </div>
            </motion.div>

            {/* Direct Course Browsing Path */}
            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white border-2 border-gray-200 p-5 sm:p-7 rounded-2xl shadow-lg hover:border-mint-500 transition-all cursor-pointer flex flex-col"
              onClick={() => navigate('/courses')}
            >
              <div className="text-center flex-1 flex flex-col">
                <BookOpen className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 text-gray-700" />
                <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-4 text-gray-900">Browse Courses</h3>
                <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed line-clamp-4">
                  Explore 20+ trending IT courses and start learning right away.
                </p>
                <div className="bg-gray-50 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                    <Target className="w-4 h-4" />
                    <span>20+ Premium Courses Available</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => { e.stopPropagation(); navigate('/courses'); }}
                  className="mt-auto w-full bg-gray-900 text-white py-2.5 sm:py-3 rounded-xl font-semibold text-sm sm:text-base hover:bg-gray-800 transition-colors"
                >
                  Explore Courses
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Process Flow Indicator */}
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-gray-500 mb-4">Complete Learning Flow:</p>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600 flex-wrap">
              <span className="bg-mint-100 px-3 py-1 rounded-full">Assessment/Browse</span>
              <ChevronRight className="w-4 h-4" />
              <span className="bg-blue-100 px-3 py-1 rounded-full">Course Purchase</span>
              <ChevronRight className="w-4 h-4" />
              <span className="bg-green-100 px-3 py-1 rounded-full">Learning</span>
              <ChevronRight className="w-4 h-4" />
              <span className="bg-yellow-100 px-3 py-1 rounded-full">Certificate</span>
            </div>
          </div>
          
          {/* AI Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="hidden sm:block relative mx-auto w-80 sm:w-96 h-56 sm:h-64 mb-12 sm:mb-20"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-mint-100 to-blue-100 rounded-3xl opacity-50" />
            <div className="absolute inset-4 flex items-center justify-center">
              <Brain className="w-24 h-24 text-mint-600" />
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-12 h-12 bg-white rounded-lg shadow-lg flex items-center justify-center"
                  animate={{
                    x: Math.cos(i * Math.PI / 3) * 80,
                    y: Math.sin(i * Math.PI / 3) * 80,
                    rotate: 360
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.5
                  }}
                >
                  {[Code, Palette, Database, Shield, Award, Target][i] && 
                    React.createElement([Code, Palette, Database, Shield, Award, Target][i], {
                      className: "w-6 h-6 text-gray-600"
                    })
                  }
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* 2. Learning Ecosystem */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="py-12 sm:py-16 bg-white/60 rounded-3xl mb-12 sm:mb-20"
        >
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-gray-900 mb-4">
              The Learning Ecosystem
            </h2>
            <p className="text-xl text-gray-600">Your journey from assessment to career success</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 relative max-w-5xl mx-auto">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-mint-200 via-blue-200 to-mint-200 transform -translate-y-1/2" />
            
            {ecosystemSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className={`relative bg-white rounded-2xl p-5 sm:p-6 shadow-lg cursor-pointer transition-all duration-300 overflow-hidden ${
                  currentStep === index ? 'ring-4 ring-mint-200 shadow-2xl' : ''
                }`}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-6 mx-auto`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-mint-500 text-white rounded-full flex items-center justify-center font-bold">
                  {step.id}
                </div>
                
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 text-center">{step.title}</h3>
                <p className="text-gray-600 text-sm sm:text-base text-center">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* 3. Featured Learning Paths */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="py-12 sm:py-16"
        >
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-gray-900 mb-4">
              Choose Your Path
            </h2>
            <p className="text-xl text-gray-600">Discover the perfect learning journey for your goals</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 max-w-6xl mx-auto">
            {learningPaths.map((path, index) => (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group flex flex-col h-full"
                onClick={() => navigate(`/courses?path=${path.id}`)}
              >
                <div className={`h-40 sm:h-48 bg-gradient-to-br ${path.color} relative p-5 sm:p-6 text-white`}>
                  <path.icon className="w-10 h-10 sm:w-12 sm:h-12 mb-3 sm:mb-4 ml-1 sm:ml-0 mt-1 sm:mt-0" />
                  <div className="absolute top-2 right-2 sm:top-4 sm:right-4">
                    <span className="bg-white/20 backdrop-blur-sm px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium">
                      {path.level}
                    </span>
                  </div>
                </div>
                
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 line-clamp-1">{path.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-4 line-clamp-2">{path.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {path.duration}
                    </span>
                    <span className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {path.students}
                    </span>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => { e.stopPropagation(); navigate(`/courses?path=${path.id}`); }}
                    className="mt-auto w-full bg-gray-900 text-white py-2.5 sm:py-3 rounded-xl font-semibold text-sm sm:text-base group-hover:bg-mint-600 transition-all duration-300 flex items-center justify-center"
                  >
                    Explore Path
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* 4. AI Assessment Preview */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="py-20 bg-gradient-to-br from-mint-50 to-blue-50 rounded-3xl mb-20"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-gray-900 mb-8">
              AI Assessment Preview
            </h2>
            
            <div className="bg-white rounded-2xl p-8 shadow-xl max-w-2xl mx-auto mb-8">
              <div className="space-y-4 mb-8">
                <AnimatePresence>
                  {chatMessages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-10 h-10 bg-mint-500 rounded-full flex items-center justify-center">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                      <div className="bg-mint-50 rounded-2xl px-4 py-3 max-w-xs">
                        <p className="text-gray-800">{message}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              
              {(
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/ai-assessment')}
                  className="bg-gradient-to-r from-mint-500 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                >
                  <motion.div
                    animate={{ 
                      boxShadow: [
                        "0 0 0 0 rgba(0, 200, 150, 0.4)",
                        "0 0 0 20px rgba(0, 200, 150, 0)",
                      ]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                    }}
                    className="absolute inset-0 rounded-xl"
                  />
                  <Sparkles className="inline-block w-5 h-5 mr-2" />
                  Take Full Assessment
                </motion.button>
              )}
            </div>
            
            <p className="text-gray-600">
              AI helps match you with the most suitable career track
            </p>
          </div>
        </motion.section>

        {/* 5. Certificate Showcase */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="py-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-gray-900 mb-8">
            Certificate Showcase
          </h2>
          
          <motion.div
            whileInView={{ scale: [0.8, 1.1, 1] }}
            viewport={{ once: true }}
            className="relative max-w-md mx-auto mb-8"
          >
            <div className="bg-gradient-to-br from-mint-500 to-blue-600 p-8 rounded-2xl text-white shadow-2xl">
              <Award className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Certificate of Completion</h3>
              <p className="text-mint-100 mb-4">Web Development Mastery</p>
              <div className="border-t border-white/20 pt-4">
                <p className="text-sm">Issued by GradMint</p>
              </div>
            </div>
            
            {/* Confetti Effect */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 bg-yellow-400 rounded-full"
                animate={{
                  y: [-20, -100],
                  x: [0, Math.random() * 200 - 100],
                  rotate: [0, 360],
                  opacity: [1, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeOut"
                }}
                style={{
                  left: '50%',
                  top: '50%'
                }}
              />
            ))}
          </motion.div>
          
          <p className="text-xl text-gray-600 mb-8">
            Earn a verified digital certificate — share it with employers
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{ 
              boxShadow: [
                "0 4px 20px rgba(0, 200, 150, 0.3)",
                "0 8px 30px rgba(0, 200, 150, 0.5)",
                "0 4px 20px rgba(0, 200, 150, 0.3)"
              ]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
            }}
            onClick={() => navigate('/certificates')}
            className="bg-mint-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-mint-600 transition-colors"
          >
            <Download className="inline-block w-5 h-5 mr-2" />
            View My Certificates
          </motion.button>
        </motion.section>
      </div>
      <ScrollButton />
    </div>
  );
};

export default Learning;
