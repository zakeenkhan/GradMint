import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Clock,
  Users,
  Star,
  Award,
  BookOpen,
  Download,
  MessageSquare,
  ChevronDown,
  Lock,
  CheckCircle,
  Sparkles,
  ArrowLeft,
  Share2
} from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';

interface Lesson {
  id: number;
  title: string;
  duration: string;
  completed: boolean;
  free: boolean;
}

interface Module {
  id: number;
  title: string;
  lessons: Lesson[];
}

interface ModuleCardProps {
  module: Module;
  moduleIndex: number;
  isPurchased: boolean;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ module, moduleIndex, isPurchased }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  const completedLessons = module.lessons.filter(lesson => lesson.completed).length;
  const totalLessons = module.lessons.length;
  const progressPercentage = (completedLessons / totalLessons) * 100;

  const handleLessonClick = (lesson: Lesson) => {
    if (lesson.free || isPurchased) {
      navigate(`/courses/${1}/lesson/${lesson.id}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: moduleIndex * 0.1 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden"
    >
      {/* Module Header */}
      <motion.div
        whileHover={{ backgroundColor: "rgba(0, 200, 150, 0.02)" }}
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-6 cursor-pointer border-b border-gray-100"
      >
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h4 className="text-lg font-bold text-gray-900 mb-2">{module.title}</h4>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>{totalLessons} lessons</span>
              <span>•</span>
              <span>{completedLessons}/{totalLessons} completed</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Progress Circle */}
            <div className="relative w-12 h-12">
              <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="2"
                />
                <motion.path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#00C896"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "0 100" }}
                  animate={{ strokeDasharray: `${progressPercentage} 100` }}
                  transition={{ duration: 1, delay: moduleIndex * 0.2 }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-semibold text-gray-700">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
            </div>
            
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-5 h-5 text-gray-400" />
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Module Lessons */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0">
              <div className="space-y-3">
                {module.lessons.map((lesson, lessonIndex) => {
                  const isAccessible = lesson.free || isPurchased;
                  const isLocked = !isAccessible;
                  
                  return (
                    <motion.div
                      key={lesson.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: lessonIndex * 0.05 }}
                      onClick={() => handleLessonClick(lesson)}
                      className={`flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer ${
                        isAccessible 
                          ? 'hover:bg-mint-50 hover:border-mint-200' 
                          : 'opacity-60'
                      } ${isLocked ? 'relative' : ''}`}
                    >
                      {/* Lesson Status Icon */}
                      <div className="flex-shrink-0">
                        {lesson.completed ? (
                          <CheckCircle className="w-6 h-6 text-mint-500" />
                        ) : isLocked ? (
                          <Lock className="w-6 h-6 text-gray-400" />
                        ) : (
                          <Play className="w-6 h-6 text-gray-400 hover:text-mint-500 transition-colors" />
                        )}
                      </div>

                      {/* Lesson Info */}
                      <div className="flex-1">
                        <h5 className={`font-medium ${isLocked ? 'text-gray-500' : 'text-gray-900'}`}>
                          {lesson.title}
                        </h5>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span>{lesson.duration}</span>
                          {lesson.free && (
                            <>
                              <span>•</span>
                              <span className="text-mint-600 font-medium">Free Preview</span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Blur Overlay for Locked Lessons */}
                      {isLocked && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="absolute inset-0 bg-white/50 backdrop-blur-[2px] rounded-xl flex items-center justify-center"
                        >
                          <div className="text-center">
                            <Lock className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                            <span className="text-xs text-gray-500 font-medium">
                              Unlock by enrolling
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

interface CourseData {
  id: number;
  title: string;
  instructor: string;
  price: number;
  originalPrice?: number;
  duration: string;
  level: string;
  rating: number;
  students: number;
  description: string;
  isAIRecommended?: boolean;
  isPurchased?: boolean;
  progress?: number;
  tags: string[];
}

const CourseDetail: React.FC = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'lessons' | 'resources' | 'reviews'>('overview');
  const [isTabsSticky, setIsTabsSticky] = useState(false);
  const [showAccessModal, setShowAccessModal] = useState(false);

  // Sample course data (in real app, fetch from API)
  const courseData: CourseData = {
    id: parseInt(courseId || '1'),
    title: 'Mastering Full Stack Web Development',
    instructor: 'Ahmed Khan',
    price: 8999,
    originalPrice: 12999,
    duration: '40 Hours',
    level: 'Intermediate',
    rating: 4.8,
    students: 2341,
    description: 'Master modern web development with React, Node.js, and MongoDB. Build real-world applications from scratch.',
    isAIRecommended: true,
    isPurchased: false,
    progress: 0,
    tags: ['Full Stack', 'React', 'Node.js', 'MongoDB', 'JavaScript']
  };

  // Handle scroll for sticky tabs
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsTabsSticky(scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BookOpen },
    { id: 'lessons', label: 'Lessons', icon: Play },
    { id: 'resources', label: 'Resources', icon: Download },
    { id: 'reviews', label: 'Reviews', icon: MessageSquare }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative bg-gradient-to-br from-mint-500 via-mint-600 to-blue-600 overflow-hidden"
      >
        {/* Animated Background Waves */}
        <div className="absolute inset-0">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-full h-full opacity-20"
              animate={{
                x: ['-100%', '100%'],
                rotate: [0, 360]
              }}
              transition={{
                duration: 20 + i * 5,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                background: `radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)`,
                transform: `translateY(${i * 20}px)`
              }}
            />
          ))}
        </div>

        <div className="relative z-10 container mx-auto px-4 py-16">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Courses
          </motion.button>

          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Course Info */}
            <div className="lg:col-span-2">
              {/* AI Recommended Badge */}
              {courseData.isAIRecommended && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6"
                >
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-semibold">AI Recommended for You</span>
                </motion.div>
              )}

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-poppins font-bold text-white mb-4"
              >
                {courseData.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xl text-mint-100 mb-6"
              >
                Learn by doing. Earn by proving.
              </motion.p>

              {/* Course Tags */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap items-center gap-4 text-white/90 mb-8"
              >
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  <span>{courseData.level}</span>
                </div>
                <div className="w-1 h-1 bg-white/50 rounded-full" />
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{courseData.duration}</span>
                </div>
                <div className="w-1 h-1 bg-white/50 rounded-full" />
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>Certification Included</span>
                </div>
              </motion.div>

              {/* Rating & Students */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-6 text-white/90"
              >
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(courseData.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-white/30'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold">{courseData.rating}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>{courseData.students.toLocaleString()} students</span>
                </div>
              </motion.div>
            </div>

            {/* Floating Price Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.6, type: "spring" }}
              className="bg-white rounded-2xl shadow-2xl p-8 sticky top-8"
            >
              {/* Animated Price Badge */}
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
                className="text-center mb-6"
              >
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  PKR {courseData.price.toLocaleString()}
                </div>
                {courseData.originalPrice && (
                  <div className="text-lg text-gray-500 line-through">
                    PKR {courseData.originalPrice.toLocaleString()}
                  </div>
                )}
                <div className="text-sm text-green-600 font-semibold mt-1">
                  Save PKR {courseData.originalPrice ? (courseData.originalPrice - courseData.price).toLocaleString() : 0}
                </div>
              </motion.div>

              {/* Enroll Button */}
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
                onClick={() => navigate(`/payment/${courseData.id}`)}
                className="w-full bg-gradient-to-r from-mint-500 to-mint-600 text-white py-4 rounded-xl font-bold text-lg hover:from-mint-600 hover:to-mint-700 transition-all duration-300 mb-4"
              >
                Enroll Now
              </motion.button>

              <div className="text-center text-sm text-gray-500 mb-6">
                30-day money-back guarantee
              </div>

              {/* Course Includes */}
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900 mb-3">This course includes:</h4>
                {[
                  'Lifetime access to course content',
                  'Certificate of completion',
                  'Direct instructor support',
                  'Mobile and desktop access',
                  'Downloadable resources'
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="flex items-center gap-3 text-sm text-gray-700"
                  >
                    <CheckCircle className="w-4 h-4 text-mint-500 flex-shrink-0" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>

              {/* Share Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={async () => {
                  const shareData = {
                    title: courseData.title,
                    text: `Check out this course: ${courseData.title}`,
                    url: window.location.href
                  };
                  
                  try {
                    if (navigator.share) {
                      await navigator.share(shareData);
                    } else {
                      // Fallback: copy to clipboard
                      await navigator.clipboard.writeText(window.location.href);
                      alert('Course link copied to clipboard!');
                    }
                  } catch (err) {
                    console.log('Share failed:', err);
                  }
                }}
                className="w-full mt-6 py-3 border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                Share Course
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Sticky Tabs Navigation */}
      <motion.div
        className={`${
          isTabsSticky ? 'fixed top-0 left-0 right-0 z-40 shadow-lg' : 'relative'
        } bg-white border-b border-gray-200 transition-all duration-300`}
        animate={{
          y: isTabsSticky ? 0 : 0,
        }}
      >
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ y: -2 }}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap border-b-2 transition-all ${
                  activeTab === tab.id
                    ? 'text-mint-600 border-mint-500 bg-mint-50'
                    : 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Tab Content Container */}
      <div className="container mx-auto px-4 py-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'overview' && (
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Course Overview</h3>
              <p className="text-gray-600">Overview content will be added in the next section...</p>
            </div>
          )}
          
          {activeTab === 'lessons' && (
            <div className="max-w-4xl mx-auto">
              {/* Progress Header */}
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">Course Content</h3>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Progress</div>
                    <div className="text-2xl font-bold text-mint-600">
                      {courseData.isPurchased ? `${courseData.progress}%` : '0%'}
                    </div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: courseData.isPurchased ? `${courseData.progress}%` : '0%' }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="bg-gradient-to-r from-mint-500 to-blue-500 h-3 rounded-full"
                  />
                </div>
                
                <div className="text-sm text-gray-600">
                  {courseData.isPurchased ? '3/12 Lessons Completed' : 'Purchase to start learning'}
                </div>
              </div>

              {/* Course Modules */}
              <div className="space-y-4">
                {[
                  {
                    id: 1,
                    title: 'Getting Started with Full Stack Development',
                    lessons: [
                      { id: 1, title: 'Introduction to Full Stack', duration: '8:30', completed: true, free: true },
                      { id: 2, title: 'Setting up Development Environment', duration: '12:45', completed: true, free: false },
                      { id: 3, title: 'Understanding the Tech Stack', duration: '15:20', completed: false, free: false }
                    ]
                  },
                  {
                    id: 2,
                    title: 'Frontend Development with React',
                    lessons: [
                      { id: 4, title: 'React Fundamentals', duration: '20:15', completed: false, free: false },
                      { id: 5, title: 'Component Architecture', duration: '18:30', completed: false, free: false },
                      { id: 6, title: 'State Management', duration: '25:45', completed: false, free: false },
                      { id: 7, title: 'Routing and Navigation', duration: '16:20', completed: false, free: false }
                    ]
                  },
                  {
                    id: 3,
                    title: 'Backend Development with Node.js',
                    lessons: [
                      { id: 8, title: 'Node.js Fundamentals', duration: '22:10', completed: false, free: false },
                      { id: 9, title: 'Express.js Framework', duration: '19:35', completed: false, free: false },
                      { id: 10, title: 'Database Integration', duration: '28:15', completed: false, free: false }
                    ]
                  },
                  {
                    id: 4,
                    title: 'Full Stack Integration & Deployment',
                    lessons: [
                      { id: 11, title: 'Connecting Frontend & Backend', duration: '24:50', completed: false, free: false },
                      { id: 12, title: 'Deployment Strategies', duration: '17:40', completed: false, free: false }
                    ]
                  }
                ].map((module, moduleIndex) => (
                  <ModuleCard
                    key={module.id}
                    module={module}
                    moduleIndex={moduleIndex}
                    isPurchased={courseData.isPurchased || false}
                  />
                ))}
              </div>

              {/* Unlock Message for Non-Purchased */}
              {!courseData.isPurchased && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-mint-50 to-blue-50 border border-mint-200 rounded-2xl p-8 mt-8 text-center"
                >
                  <Lock className="w-12 h-12 text-mint-600 mx-auto mb-4" />
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Unlock Full Course Access</h4>
                  <p className="text-gray-600 mb-6">
                    Get lifetime access to all lessons, resources, and earn your completion certificate.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate(`/payment/${courseData.id}`)}
                    className="bg-mint-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-mint-700 transition-colors"
                  >
                    Enroll Now - PKR {courseData.price.toLocaleString()}
                  </motion.button>
                </motion.div>
              )}
            </div>
          )}
          
          {activeTab === 'resources' && (
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Course Resources</h3>
              <p className="text-gray-600">Resources content will be added in the next section...</p>
            </div>
          )}
          
          {activeTab === 'reviews' && (
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Student Reviews</h3>
              <p className="text-gray-600">Reviews content will be added in the next section...</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Floating Enroll Button - Moved to left side */}
      {!courseData.isPurchased && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="fixed bottom-6 left-6 z-50"
        >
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
            onClick={() => navigate(`/payment/${courseData.id}`)}
            className="bg-gradient-to-r from-mint-500 to-mint-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:from-mint-600 hover:to-mint-700 transition-all duration-300 flex items-center gap-2"
          >
            <Play className="w-5 h-5" />
            <span className="hidden sm:inline">Enroll Now</span>
          </motion.button>
        </motion.div>
      )}

      {/* Access Control Modal */}
      <AnimatePresence>
        {showAccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
            >
              <div className="w-16 h-16 bg-mint-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lock className="w-8 h-8 text-mint-600" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Course Not Enrolled
              </h3>
              <p className="text-gray-600 mb-6">
                This course isn't included in your enrollment. Would you like to purchase access to unlock all lessons and resources?
              </p>
              
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setShowAccessModal(false);
                    navigate(`/payment/${courseData.id}`);
                  }}
                  className="w-full bg-mint-600 text-white py-3 rounded-xl font-semibold hover:bg-mint-700 transition-colors"
                >
                  Buy This Course - PKR {courseData.price.toLocaleString()}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowAccessModal(false)}
                  className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                >
                  Go Back
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-mint-500 origin-left z-50"
        style={{
          scaleX: typeof window !== 'undefined' ? 
            (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) : 0
        }}
      />
    </div>
  );
};

export default CourseDetail;
