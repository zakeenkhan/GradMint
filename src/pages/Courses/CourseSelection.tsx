import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Clock,
  Users,
  Star,
  ShoppingCart,
  Eye,
  Award,
  Filter,
  Search,
  ChevronDown,
  X,
  Sparkles,
  Lock,
  CheckCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ScrollButton from '../../components/ScrollButton';

interface Course {
  id: number;
  title: string;
  instructor: string;
  price: number;
  originalPrice?: number;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  students: number;
  thumbnail: string;
  category: string;
  tags: string[];
  description: string;
  isAIRecommended?: boolean;
  isPurchased?: boolean;
  progress?: number;
}

const CourseSelection: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewCourse, setPreviewCourse] = useState<Course | null>(null);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);

  const categories = ['All', 'Web Development', 'AI & ML', 'Data Science', 'UI/UX Design', 'Mobile Development', 'DevOps', 'Cybersecurity', 'Blockchain', 'Backend Development', 'Game Development'];

  const courses: Course[] = [
    {
      id: 1,
      title: 'React Fundamentals',
      instructor: 'Ahmed Khan',
      price: 4999,
      originalPrice: 7999,
      duration: '8 hours',
      level: 'Beginner',
      rating: 4.8,
      students: 1234,
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop',
      category: 'Web Development',
      tags: ['React', 'JavaScript', 'Frontend'],
      description: 'Master the basics of React including components, hooks, and state management.',
      isAIRecommended: true,
      isPurchased: false,
      progress: 0
    },
    {
      id: 2,
      title: 'Advanced TypeScript',
      instructor: 'Sarah Ahmed',
      price: 5999,
      originalPrice: 8999,
      duration: '12 hours',
      level: 'Advanced',
      rating: 4.9,
      students: 856,
      thumbnail: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=300&h=200&fit=crop',
      category: 'Web Development',
      tags: ['TypeScript', 'JavaScript', 'Programming'],
      description: 'Deep dive into TypeScript for building scalable applications.'
    },
    {
      id: 3,
      title: 'Full Stack Development',
      instructor: 'Hassan Ali',
      price: 8999,
      originalPrice: 12999,
      duration: '24 hours',
      level: 'Intermediate',
      rating: 4.7,
      students: 2341,
      thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=300&h=200&fit=crop',
      category: 'Web Development',
      tags: ['Full Stack', 'Node.js', 'React'],
      description: 'Build complete web applications from frontend to backend.'
    },
    {
      id: 4,
      title: 'Python for Data Science',
      instructor: 'Dr. Fatima Sheikh',
      price: 6999,
      originalPrice: 9999,
      duration: '16 hours',
      level: 'Intermediate',
      rating: 4.8,
      students: 1876,
      thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=300&h=200&fit=crop',
      category: 'Data Science',
      tags: ['Python', 'Data Analysis', 'Pandas'],
      description: 'Learn data analysis and visualization with Python.',
      isAIRecommended: true
    },
    {
      id: 5,
      title: 'UI/UX Design Principles',
      instructor: 'Zara Malik',
      price: 4499,
      originalPrice: 6999,
      duration: '10 hours',
      level: 'Beginner',
      rating: 4.6,
      students: 1543,
      thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop',
      category: 'UI/UX Design',
      tags: ['Design', 'Figma', 'User Experience'],
      description: 'Design intuitive and engaging user experiences.'
    },
    {
      id: 6,
      title: 'Machine Learning Basics',
      instructor: 'Dr. Omar Rashid',
      price: 7999,
      originalPrice: 11999,
      duration: '20 hours',
      level: 'Intermediate',
      rating: 4.9,
      students: 987,
      thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=300&h=200&fit=crop',
      category: 'AI & ML',
      tags: ['Machine Learning', 'Python', 'AI'],
      description: 'Introduction to machine learning algorithms and applications.'
    },
    {
      id: 7,
      title: 'Next.js & Server Components',
      instructor: 'Ali Hassan',
      price: 6499,
      originalPrice: 9499,
      duration: '14 hours',
      level: 'Advanced',
      rating: 4.7,
      students: 1205,
      thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=200&fit=crop',
      category: 'Web Development',
      tags: ['Next.js', 'React', 'Server Components'],
      description: 'Build modern full-stack applications with Next.js and server components.'
    },
    {
      id: 8,
      title: 'AI & ChatGPT Integration',
      instructor: 'Ayesha Khan',
      price: 5499,
      originalPrice: 7999,
      duration: '10 hours',
      level: 'Intermediate',
      rating: 4.9,
      students: 2156,
      thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300&h=200&fit=crop',
      category: 'AI & ML',
      tags: ['AI', 'ChatGPT', 'Integration'],
      description: 'Learn to integrate AI and ChatGPT into your applications.',
      isAIRecommended: true
    },
    {
      id: 9,
      title: 'Blockchain & Web3 Development',
      instructor: 'Hamza Sheikh',
      price: 9999,
      originalPrice: 14999,
      duration: '20 hours',
      level: 'Advanced',
      rating: 4.6,
      students: 743,
      thumbnail: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=300&h=200&fit=crop',
      category: 'Blockchain',
      tags: ['Blockchain', 'Web3', 'Smart Contracts'],
      description: 'Master blockchain technology and build decentralized applications.'
    },
    {
      id: 10,
      title: 'DevOps & Cloud Computing',
      instructor: 'Usman Ali',
      price: 7499,
      originalPrice: 10999,
      duration: '16 hours',
      level: 'Intermediate',
      rating: 4.7,
      students: 1432,
      thumbnail: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=300&h=200&fit=crop',
      category: 'DevOps',
      tags: ['DevOps', 'Cloud', 'AWS'],
      description: 'Deploy and manage scalable applications with modern DevOps practices.'
    },
    {
      id: 11,
      title: 'Cybersecurity Fundamentals',
      instructor: 'Sara Ahmed',
      price: 6999,
      originalPrice: 9999,
      duration: '14 hours',
      level: 'Beginner',
      rating: 4.8,
      students: 1098,
      thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=300&h=200&fit=crop',
      category: 'Cybersecurity',
      tags: ['Security', 'Ethical Hacking', 'Protection'],
      description: 'Protect applications and systems from security threats.'
    },
    {
      id: 12,
      title: 'Mobile App Development - React Native',
      instructor: 'Bilal Khan',
      price: 7999,
      originalPrice: 11999,
      duration: '18 hours',
      level: 'Intermediate',
      rating: 4.6,
      students: 1876,
      thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=200&fit=crop',
      category: 'Mobile Development',
      tags: ['React Native', 'Mobile', 'Cross Platform'],
      description: 'Create cross-platform mobile apps for iOS and Android.'
    },
    {
      id: 13,
      title: 'Deep Learning & Neural Networks',
      instructor: 'Dr. Farah Noor',
      price: 9499,
      originalPrice: 13999,
      duration: '22 hours',
      level: 'Advanced',
      rating: 4.9,
      students: 654,
      thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=300&h=200&fit=crop',
      category: 'AI & ML',
      tags: ['Deep Learning', 'Neural Networks', 'TensorFlow'],
      description: 'Build intelligent applications with deep learning and neural networks.'
    },
    {
      id: 14,
      title: 'GraphQL & Modern APIs',
      instructor: 'Ahmed Raza',
      price: 5999,
      originalPrice: 8999,
      duration: '12 hours',
      level: 'Intermediate',
      rating: 4.7,
      students: 987,
      thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop',
      category: 'Backend Development',
      tags: ['GraphQL', 'APIs', 'Backend'],
      description: 'Build efficient backend services with GraphQL and modern API design.'
    },
    {
      id: 15,
      title: 'Flutter - Cross Platform Development',
      instructor: 'Nadia Shah',
      price: 7499,
      originalPrice: 10999,
      duration: '18 hours',
      level: 'Intermediate',
      rating: 4.8,
      students: 1321,
      thumbnail: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=300&h=200&fit=crop',
      category: 'Mobile Development',
      tags: ['Flutter', 'Dart', 'Mobile'],
      description: 'Create beautiful cross-platform mobile apps with Flutter.'
    },
    {
      id: 16,
      title: 'Advanced System Design',
      instructor: 'Tariq Ali',
      price: 8999,
      originalPrice: 12999,
      duration: '20 hours',
      level: 'Advanced',
      rating: 4.9,
      students: 765,
      thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop',
      category: 'Backend Development',
      tags: ['System Design', 'Architecture', 'Scalability'],
      description: 'Master advanced programming, system design, and software architecture.'
    },
    {
      id: 17,
      title: 'Data Engineering with Apache Spark',
      instructor: 'Dr. Sana Malik',
      price: 9999,
      originalPrice: 14999,
      duration: '24 hours',
      level: 'Advanced',
      rating: 4.8,
      students: 543,
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop',
      category: 'Data Science',
      tags: ['Apache Spark', 'Big Data', 'Data Engineering'],
      description: 'Build robust data pipelines and process big data with Apache Spark.'
    },
    {
      id: 18,
      title: 'Game Development with Unity',
      instructor: 'Hassan Raza',
      price: 8499,
      originalPrice: 11999,
      duration: '20 hours',
      level: 'Intermediate',
      rating: 4.7,
      students: 1098,
      thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=200&fit=crop',
      category: 'Game Development',
      tags: ['Unity', 'Game Dev', '3D'],
      description: 'Create engaging 2D and 3D games with Unity engine.'
    },
    {
      id: 19,
      title: 'Figma to Code - Design Implementation',
      instructor: 'Zainab Khan',
      price: 4999,
      originalPrice: 7499,
      duration: '10 hours',
      level: 'Beginner',
      rating: 4.6,
      students: 1654,
      thumbnail: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=300&h=200&fit=crop',
      category: 'UI/UX Design',
      tags: ['Figma', 'Design', 'Implementation'],
      description: 'Convert Figma designs into pixel-perfect code implementations.'
    },
    {
      id: 20,
      title: 'Microservices Architecture',
      instructor: 'Kamran Sheikh',
      price: 9499,
      originalPrice: 13999,
      duration: '22 hours',
      level: 'Advanced',
      rating: 4.9,
      students: 876,
      thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop',
      category: 'Backend Development',
      tags: ['Microservices', 'Docker', 'Architecture'],
      description: 'Build scalable distributed systems with microservices and Docker.'
    }
  ];

  useEffect(() => {
    let filtered = courses;
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(course => 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    setFilteredCourses(filtered);
  }, [selectedCategory, searchQuery]);

  const handlePreview = (course: Course) => {
    setPreviewCourse(course);
    setShowPreviewModal(true);
  };

  // Check if course is already purchased
  const isCourseEnrolled = (courseId: number) => {
    const enrolledCourses = JSON.parse(localStorage.getItem('enrolledCourses') || '[]');
    return enrolledCourses.includes(courseId);
  };

  const handleEnroll = (courseId: number) => {
    if (isCourseEnrolled(courseId)) {
      // If already enrolled, go directly to learning
      console.log('Already enrolled, starting learning:', courseId);
      navigate(`/courses/${courseId}/lesson/1`);
    } else {
      // If not enrolled, go to payment
      console.log('Enrolling in course:', courseId);
      navigate(`/payment/${courseId}`);
    }
  };

  const handleViewCourse = (courseId: number) => {
    console.log('Viewing course:', courseId);
    navigate(`/course-detail/${courseId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-mint-50">
      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative py-20 px-4 text-center overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-mint-500/10 to-blue-500/10">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-32 h-32 bg-mint-200/20 rounded-full"
              animate={{
                x: [0, 100, 0],
                y: [0, -50, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                left: `${10 + i * 15}%`,
                top: `${20 + (i % 2) * 40}%`
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-poppins font-bold text-gray-900 mb-6"
          >
            Master Your{' '}
            <span className="bg-gradient-to-r from-mint-500 to-blue-600 bg-clip-text text-transparent">
              Tech Journey
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-gray-600 mb-8"
          >
            Learn by doing. Earn by proving. 20+ Premium courses designed for real-world success.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="relative max-w-md mx-auto mb-8"
          >
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-mint-500 focus:border-transparent shadow-lg"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Category Filter */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4 overflow-x-auto">
            <Filter className="w-5 h-5 text-gray-600 flex-shrink-0" />
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-mint-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Course Grid */}
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              onClick={() => {
                console.log('Course card clicked:', course.id);
                navigate(`/course-detail/${course.id}`);
              }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 relative group cursor-pointer"
            >
              {/* Course Thumbnail */}
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-mint-400 to-blue-500">
                <img 
                  src={course.thumbnail} 
                  alt={course.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=300&h=200&fit=crop';
                  }}
                />
                {/* AI Recommended Badge */}
                {course.isAIRecommended && (
                  <div className="absolute top-4 left-4 z-10">
                    <div className="bg-gradient-to-r from-mint-500 to-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      AI Recommended
                    </div>
                  </div>
                )}
              </div>

              {/* Course Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                    course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {course.level}
                  </span>
                  
                  {course.isPurchased && (
                    <div className="flex items-center gap-1 text-mint-600">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-xs font-medium">Owned</span>
                    </div>
                  )}
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{course.title}</h3>
                <p className="text-sm text-gray-600 mb-3">by {course.instructor}</p>

                {/* Rating & Students */}
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{course.students.toLocaleString()}</span>
                  </div>
                </div>

                {/* Progress Bar (if purchased) */}
                {course.isPurchased && course.progress !== undefined && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${course.progress}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="bg-mint-500 h-2 rounded-full"
                      />
                    </div>
                  </div>
                )}

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">PKR {course.price.toLocaleString()}</span>
                    {course.originalPrice && (
                      <span className="text-sm text-gray-500 line-through ml-2">
                        PKR {course.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEnroll(course.id);
                    }}
                    className={`flex-1 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 ${
                      isCourseEnrolled(course.id)
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-mint-600 text-white hover:bg-mint-700'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {isCourseEnrolled(course.id) 
                      ? 'Continue Learning' 
                      : `Enroll - PKR ${course.price.toLocaleString()}`
                    }
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePreview(course);
                    }}
                    className="px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {showPreviewModal && previewCourse && (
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
              className="bg-white rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{previewCourse.title}</h2>
                  <p className="text-gray-600">by {previewCourse.instructor}</p>
                </div>
                <button
                  onClick={() => setShowPreviewModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Preview Video Placeholder */}
              <div className="aspect-video bg-gradient-to-br from-mint-400 to-blue-500 rounded-xl mb-6 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
                >
                  <Play className="w-10 h-10 text-white ml-1" />
                </motion.div>
              </div>

              <p className="text-gray-700 mb-6">{previewCourse.description}</p>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{previewCourse.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-5 h-5 text-gray-500" />
                  <span>{previewCourse.students.toLocaleString()} students</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-5 h-5 text-gray-500" />
                  <span>{previewCourse.duration}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setShowPreviewModal(false);
                    handleEnroll(previewCourse.id);
                  }}
                  className={`flex-1 py-3 rounded-xl font-semibold transition-colors ${
                    isCourseEnrolled(previewCourse.id)
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-mint-600 text-white hover:bg-mint-700'
                  }`}
                >
                  {isCourseEnrolled(previewCourse.id)
                    ? 'Continue Learning'
                    : `Enroll Now - PKR ${previewCourse.price.toLocaleString()}`
                  }
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowPreviewModal(false)}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Buttons */}
      <ScrollButton />
    </div>
  );
};

export default CourseSelection;
