import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Clock, CheckCircle, ArrowLeft, BookOpen, Award } from 'lucide-react';

interface Lesson {
  id: number;
  title: string;
  duration: string;
  completed: boolean;
  videoUrl?: string;
}

interface Module {
  id: number;
  title: string;
  lessons: Lesson[];
}

interface CourseData {
  id: number;
  title: string;
  instructor: string;
  modules: Module[];
}

const LearningWorkspaceSimple: React.FC = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [currentLesson, setCurrentLesson] = useState(0);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(false);

  // Course data based on courseId
  const getCourseData = (courseId: string): CourseData => {
    const courseIdNum = parseInt(courseId || '1');
    
    const courseDataMap: Record<number, CourseData> = {
      1: {
        id: 1,
        title: 'React Fundamentals',
        instructor: 'Ahmed Khan',
        modules: [
          {
            id: 1,
            title: 'Introduction to React',
            lessons: [
              { id: 1, title: 'What is React?', duration: '15 min', completed: true },
              { id: 2, title: 'Setting up Development Environment', duration: '20 min', completed: true },
              { id: 3, title: 'Your First React Component', duration: '25 min', completed: false }
            ]
          },
          {
            id: 2,
            title: 'Components and JSX',
            lessons: [
              { id: 4, title: 'Understanding Components', duration: '20 min', completed: false },
              { id: 5, title: 'JSX Syntax', duration: '18 min', completed: false }
            ]
          }
        ]
      },
      10: {
        id: 10,
        title: 'DevOps & Cloud Computing',
        instructor: 'Usman Ali',
        modules: [
          {
            id: 1,
            title: 'Introduction to DevOps',
            lessons: [
              { id: 1, title: 'What is DevOps?', duration: '20 min', completed: true },
              { id: 2, title: 'DevOps Culture and Practices', duration: '25 min', completed: false },
              { id: 3, title: 'CI/CD Pipeline Basics', duration: '30 min', completed: false }
            ]
          },
          {
            id: 2,
            title: 'Cloud Computing Fundamentals',
            lessons: [
              { id: 4, title: 'Introduction to AWS', duration: '35 min', completed: false },
              { id: 5, title: 'Docker Containers', duration: '40 min', completed: false },
              { id: 6, title: 'Kubernetes Basics', duration: '45 min', completed: false }
            ]
          }
        ]
      },
      4: {
        id: 4,
        title: 'Python for Data Science',
        instructor: 'Dr. Fatima Sheikh',
        modules: [
          {
            id: 1,
            title: 'Python Basics',
            lessons: [
              { id: 1, title: 'Python Syntax and Variables', duration: '25 min', completed: true },
              { id: 2, title: 'Data Types and Structures', duration: '30 min', completed: false },
              { id: 3, title: 'Control Flow', duration: '20 min', completed: false }
            ]
          },
          {
            id: 2,
            title: 'Data Analysis with Pandas',
            lessons: [
              { id: 4, title: 'Introduction to Pandas', duration: '35 min', completed: false },
              { id: 5, title: 'Data Manipulation', duration: '40 min', completed: false }
            ]
          }
        ]
      },
      6: {
        id: 6,
        title: 'Machine Learning Basics',
        instructor: 'Dr. Omar Rashid',
        modules: [
          {
            id: 1,
            title: 'Introduction to ML',
            lessons: [
              { id: 1, title: 'What is Machine Learning?', duration: '30 min', completed: true },
              { id: 2, title: 'Types of Machine Learning', duration: '25 min', completed: false },
              { id: 3, title: 'ML Workflow', duration: '35 min', completed: false }
            ]
          },
          {
            id: 2,
            title: 'Supervised Learning',
            lessons: [
              { id: 4, title: 'Linear Regression', duration: '45 min', completed: false },
              { id: 5, title: 'Classification Algorithms', duration: '50 min', completed: false }
            ]
          }
        ]
      },
      // Add remaining courses 7-20
      7: {
        id: 7,
        title: 'Next.js & Server Components',
        instructor: 'Ali Hassan',
        modules: [
          {
            id: 1,
            title: 'Next.js Fundamentals',
            lessons: [
              { id: 1, title: 'Introduction to Next.js', duration: '25 min', completed: true },
              { id: 2, title: 'Pages and Routing', duration: '30 min', completed: false },
              { id: 3, title: 'Server Components', duration: '35 min', completed: false }
            ]
          }
        ]
      },
      8: {
        id: 8,
        title: 'AI & ChatGPT Integration',
        instructor: 'Ayesha Khan',
        modules: [
          {
            id: 1,
            title: 'AI Integration Basics',
            lessons: [
              { id: 1, title: 'Understanding AI APIs', duration: '20 min', completed: true },
              { id: 2, title: 'ChatGPT Integration', duration: '30 min', completed: false },
              { id: 3, title: 'Building AI Features', duration: '40 min', completed: false }
            ]
          }
        ]
      },
      9: {
        id: 9,
        title: 'Blockchain & Web3 Development',
        instructor: 'Hamza Sheikh',
        modules: [
          {
            id: 1,
            title: 'Blockchain Fundamentals',
            lessons: [
              { id: 1, title: 'What is Blockchain?', duration: '30 min', completed: true },
              { id: 2, title: 'Smart Contracts', duration: '45 min', completed: false },
              { id: 3, title: 'Web3 Development', duration: '50 min', completed: false }
            ]
          }
        ]
      },
      11: {
        id: 11,
        title: 'Cybersecurity Fundamentals',
        instructor: 'Sara Ahmed',
        modules: [
          {
            id: 1,
            title: 'Security Basics',
            lessons: [
              { id: 1, title: 'Introduction to Cybersecurity', duration: '25 min', completed: true },
              { id: 2, title: 'Common Threats', duration: '30 min', completed: false },
              { id: 3, title: 'Security Best Practices', duration: '35 min', completed: false }
            ]
          }
        ]
      },
      12: {
        id: 12,
        title: 'Mobile App Development - React Native',
        instructor: 'Bilal Khan',
        modules: [
          {
            id: 1,
            title: 'React Native Basics',
            lessons: [
              { id: 1, title: 'Setting up React Native', duration: '30 min', completed: true },
              { id: 2, title: 'Components and Navigation', duration: '40 min', completed: false },
              { id: 3, title: 'Native Features', duration: '45 min', completed: false }
            ]
          }
        ]
      },
      13: {
        id: 13,
        title: 'Deep Learning & Neural Networks',
        instructor: 'Dr. Farah Noor',
        modules: [
          {
            id: 1,
            title: 'Deep Learning Fundamentals',
            lessons: [
              { id: 1, title: 'Introduction to Neural Networks', duration: '35 min', completed: true },
              { id: 2, title: 'Training Deep Networks', duration: '50 min', completed: false },
              { id: 3, title: 'CNN and RNN', duration: '60 min', completed: false }
            ]
          }
        ]
      },
      14: {
        id: 14,
        title: 'GraphQL & Modern APIs',
        instructor: 'Ahmed Raza',
        modules: [
          {
            id: 1,
            title: 'GraphQL Basics',
            lessons: [
              { id: 1, title: 'Introduction to GraphQL', duration: '25 min', completed: true },
              { id: 2, title: 'Queries and Mutations', duration: '35 min', completed: false },
              { id: 3, title: 'GraphQL Server', duration: '40 min', completed: false }
            ]
          }
        ]
      },
      15: {
        id: 15,
        title: 'Flutter - Cross Platform Development',
        instructor: 'Nadia Shah',
        modules: [
          {
            id: 1,
            title: 'Flutter Fundamentals',
            lessons: [
              { id: 1, title: 'Introduction to Flutter', duration: '30 min', completed: true },
              { id: 2, title: 'Widgets and Layouts', duration: '40 min', completed: false },
              { id: 3, title: 'State Management', duration: '45 min', completed: false }
            ]
          }
        ]
      },
      16: {
        id: 16,
        title: 'Advanced System Design',
        instructor: 'Tariq Ali',
        modules: [
          {
            id: 1,
            title: 'System Design Principles',
            lessons: [
              { id: 1, title: 'Scalability Concepts', duration: '40 min', completed: true },
              { id: 2, title: 'Database Design', duration: '50 min', completed: false },
              { id: 3, title: 'Microservices Architecture', duration: '60 min', completed: false }
            ]
          }
        ]
      },
      17: {
        id: 17,
        title: 'Data Engineering with Apache Spark',
        instructor: 'Dr. Sana Malik',
        modules: [
          {
            id: 1,
            title: 'Big Data Fundamentals',
            lessons: [
              { id: 1, title: 'Introduction to Big Data', duration: '35 min', completed: true },
              { id: 2, title: 'Apache Spark Basics', duration: '45 min', completed: false },
              { id: 3, title: 'Data Processing Pipelines', duration: '55 min', completed: false }
            ]
          }
        ]
      },
      18: {
        id: 18,
        title: 'Game Development with Unity',
        instructor: 'Hassan Raza',
        modules: [
          {
            id: 1,
            title: 'Unity Basics',
            lessons: [
              { id: 1, title: 'Introduction to Unity', duration: '30 min', completed: true },
              { id: 2, title: '2D Game Development', duration: '45 min', completed: false },
              { id: 3, title: '3D Game Development', duration: '60 min', completed: false }
            ]
          }
        ]
      },
      19: {
        id: 19,
        title: 'Figma to Code - Design Implementation',
        instructor: 'Zainab Khan',
        modules: [
          {
            id: 1,
            title: 'Design to Code Workflow',
            lessons: [
              { id: 1, title: 'Understanding Figma', duration: '20 min', completed: true },
              { id: 2, title: 'Converting Designs to HTML/CSS', duration: '35 min', completed: false },
              { id: 3, title: 'React Component Implementation', duration: '40 min', completed: false }
            ]
          }
        ]
      },
      20: {
        id: 20,
        title: 'Microservices Architecture',
        instructor: 'Kamran Sheikh',
        modules: [
          {
            id: 1,
            title: 'Microservices Fundamentals',
            lessons: [
              { id: 1, title: 'Introduction to Microservices', duration: '35 min', completed: true },
              { id: 2, title: 'Docker and Containers', duration: '45 min', completed: false },
              { id: 3, title: 'Service Communication', duration: '50 min', completed: false }
            ]
          }
        ]
      }
    };

    return courseDataMap[courseIdNum] || courseDataMap[1]; // Default to React if course not found
  };

  const courseData = getCourseData(courseId || '1');
  const currentLessonData = courseData.modules[0]?.lessons[currentLesson];

  // Mark lesson as complete function
  const markLessonComplete = () => {
    setLessonCompleted(true);
    setShowCompletionModal(true);
    
    // Save completion to localStorage (in real app, this would be API call)
    const completedCourses = JSON.parse(localStorage.getItem('completedCourses') || '[]');
    if (!completedCourses.includes(courseData.id)) {
      completedCourses.push(courseData.id);
      localStorage.setItem('completedCourses', JSON.stringify(completedCourses));
    }
    
    // Generate certificate data
    const certificate = {
      id: Date.now(),
      courseId: courseData.id,
      courseName: courseData.title,
      instructor: courseData.instructor,
      completedDate: new Date().toLocaleDateString(),
      studentName: 'Student Name', // In real app, get from user context
    };
    
    // Save certificate to localStorage
    const certificates = JSON.parse(localStorage.getItem('certificates') || '[]');
    certificates.push(certificate);
    localStorage.setItem('certificates', JSON.stringify(certificates));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/courses')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-5 h-5" />
                Back to Courses
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{courseData.title}</h1>
                <p className="text-sm text-gray-600">by {courseData.instructor}</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              Progress: {Math.round((courseData.modules.flatMap(m => m.lessons).filter(l => l.completed).length / courseData.modules.flatMap(m => m.lessons).length) * 100)}%
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Course Modules */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold mb-4">Course Content</h3>
              <div className="space-y-4">
                {courseData.modules.map((module, moduleIndex) => (
                  <div key={module.id} className="border-b pb-4 last:border-b-0">
                    <h4 className="font-medium text-gray-900 mb-2">{module.title}</h4>
                    <div className="space-y-2">
                      {module.lessons.map((lesson, lessonIndex) => (
                        <button
                          key={lesson.id}
                          onClick={() => setCurrentLesson(moduleIndex * 10 + lessonIndex)}
                          className={`w-full text-left p-2 rounded-lg text-sm transition-colors ${
                            currentLesson === moduleIndex * 10 + lessonIndex
                              ? 'bg-mint-50 text-mint-700 border border-mint-200'
                              : 'hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {lesson.completed ? (
                              <CheckCircle className="w-4 h-4 text-green-500" />
                            ) : (
                              <Play className="w-4 h-4 text-gray-400" />
                            )}
                            <span className="flex-1">{lesson.title}</span>
                            <span className="text-xs text-gray-500">{lesson.duration}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              {/* Video Player */}
              <div className="aspect-video bg-gradient-to-br from-gray-800 via-gray-900 to-black relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0" style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                    backgroundSize: '40px 40px'
                  }}></div>
                </div>
                
                {/* Play Button and Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white z-10">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="mb-6"
                    >
                      <div className="w-20 h-20 mx-auto bg-mint-500/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-mint-400/50">
                        <Play className="w-10 h-10 text-mint-400 ml-1" />
                      </div>
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-2">
                      {currentLessonData?.title || 'Select a lesson to start'}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {currentLessonData?.duration || 'Choose a lesson from the sidebar'}
                    </p>
                  </div>
                </div>
                
                {/* Video Controls Placeholder */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <div className="flex items-center gap-4">
                    <button className="text-white hover:text-mint-400 transition-colors">
                      <Play className="w-5 h-5" />
                    </button>
                    <div className="flex-1 h-1 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-mint-500 w-0"></div>
                    </div>
                    <span className="text-white text-sm">0:00 / {currentLessonData?.duration || '0:00'}</span>
                  </div>
                </div>
              </div>

              {/* Lesson Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {currentLessonData?.title || 'Welcome to the Course'}
                    </h2>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {currentLessonData?.duration || '0 min'}
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-4 h-4" />
                        Module {Math.floor((currentLesson || 0) / 10) + 1}
                      </div>
                    </div>
                  </div>
                  {currentLessonData && !lessonCompleted && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={markLessonComplete}
                      className="bg-mint-600 text-white px-6 py-2 rounded-lg hover:bg-mint-700 transition-colors"
                    >
                      Mark Complete
                    </motion.button>
                  )}
                  {lessonCompleted && (
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-semibold">Completed!</span>
                    </div>
                  )}
                </div>

                {/* Course-specific content */}
                <div className="prose max-w-none">
                  {courseData.id === 1 && (
                    <div>
                      <p>Welcome to React Fundamentals! In this course, you'll learn:</p>
                      <ul>
                        <li>React components and JSX syntax</li>
                        <li>State management with hooks</li>
                        <li>Event handling and forms</li>
                        <li>Building interactive user interfaces</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 4 && (
                    <div>
                      <p>Welcome to Python for Data Science! Learn to:</p>
                      <ul>
                        <li>Python programming fundamentals</li>
                        <li>Data manipulation with Pandas</li>
                        <li>Data visualization with Matplotlib</li>
                        <li>Statistical analysis and machine learning basics</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 6 && (
                    <div>
                      <p>Welcome to Machine Learning Basics! Discover:</p>
                      <ul>
                        <li>Fundamental ML concepts and algorithms</li>
                        <li>Supervised and unsupervised learning</li>
                        <li>Model evaluation and validation</li>
                        <li>Real-world ML project implementation</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 7 && (
                    <div>
                      <p>Welcome to Next.js & Server Components! Master:</p>
                      <ul>
                        <li>Next.js framework fundamentals</li>
                        <li>Server-side rendering and static generation</li>
                        <li>API routes and server components</li>
                        <li>Performance optimization techniques</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 8 && (
                    <div>
                      <p>Welcome to AI & ChatGPT Integration! Learn:</p>
                      <ul>
                        <li>AI API integration techniques</li>
                        <li>ChatGPT and OpenAI implementation</li>
                        <li>Building AI-powered features</li>
                        <li>Prompt engineering best practices</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 9 && (
                    <div>
                      <p>Welcome to Blockchain & Web3 Development! Explore:</p>
                      <ul>
                        <li>Blockchain technology fundamentals</li>
                        <li>Smart contract development</li>
                        <li>Web3 application building</li>
                        <li>DeFi and NFT implementation</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 10 && (
                    <div>
                      <p>Welcome to DevOps & Cloud Computing! You'll master:</p>
                      <ul>
                        <li>DevOps culture and best practices</li>
                        <li>CI/CD pipeline implementation</li>
                        <li>Cloud infrastructure with AWS</li>
                        <li>Container orchestration with Kubernetes</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 11 && (
                    <div>
                      <p>Welcome to Cybersecurity Fundamentals! Learn:</p>
                      <ul>
                        <li>Security threat identification</li>
                        <li>Ethical hacking techniques</li>
                        <li>Network security protocols</li>
                        <li>Security best practices implementation</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 12 && (
                    <div>
                      <p>Welcome to React Native Development! Build:</p>
                      <ul>
                        <li>Cross-platform mobile applications</li>
                        <li>Native device feature integration</li>
                        <li>Performance-optimized mobile apps</li>
                        <li>App store deployment strategies</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 13 && (
                    <div>
                      <p>Welcome to Deep Learning & Neural Networks! Master:</p>
                      <ul>
                        <li>Neural network architectures</li>
                        <li>Deep learning model training</li>
                        <li>CNN and RNN implementations</li>
                        <li>Advanced AI model deployment</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 14 && (
                    <div>
                      <p>Welcome to GraphQL & Modern APIs! Learn:</p>
                      <ul>
                        <li>GraphQL query language</li>
                        <li>API schema design</li>
                        <li>Resolver implementation</li>
                        <li>Modern API architecture patterns</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 15 && (
                    <div>
                      <p>Welcome to Flutter Development! Create:</p>
                      <ul>
                        <li>Beautiful cross-platform apps</li>
                        <li>Custom widget development</li>
                        <li>State management solutions</li>
                        <li>Platform-specific integrations</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 16 && (
                    <div>
                      <p>Welcome to Advanced System Design! Master:</p>
                      <ul>
                        <li>Scalable system architecture</li>
                        <li>Database design patterns</li>
                        <li>Microservices implementation</li>
                        <li>Performance optimization strategies</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 17 && (
                    <div>
                      <p>Welcome to Data Engineering with Apache Spark! Learn:</p>
                      <ul>
                        <li>Big data processing techniques</li>
                        <li>Apache Spark fundamentals</li>
                        <li>Data pipeline construction</li>
                        <li>Real-time data processing</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 18 && (
                    <div>
                      <p>Welcome to Game Development with Unity! Create:</p>
                      <ul>
                        <li>2D and 3D game experiences</li>
                        <li>Game physics and mechanics</li>
                        <li>Interactive gameplay systems</li>
                        <li>Multi-platform game deployment</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 19 && (
                    <div>
                      <p>Welcome to Figma to Code! Master:</p>
                      <ul>
                        <li>Design-to-code workflows</li>
                        <li>Pixel-perfect implementation</li>
                        <li>Component-based development</li>
                        <li>Responsive design conversion</li>
                      </ul>
                    </div>
                  )}
                  {courseData.id === 20 && (
                    <div>
                      <p>Welcome to Microservices Architecture! Build:</p>
                      <ul>
                        <li>Distributed system architectures</li>
                        <li>Docker containerization</li>
                        <li>Service communication patterns</li>
                        <li>Scalable microservice deployments</li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Completion Modal */}
      <AnimatePresence>
        {showCompletionModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <Award className="w-12 h-12 text-white" />
              </motion.div>

              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Congratulations! 🎉
              </h2>
              <p className="text-gray-600 mb-6">
                You've successfully completed <strong>{courseData.title}</strong>!
                Your certificate has been generated and is ready for download.
              </p>

              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setShowCompletionModal(false);
                    navigate('/certificates');
                  }}
                  className="w-full bg-mint-600 text-white py-3 rounded-xl font-semibold hover:bg-mint-700 transition-colors"
                >
                  View Certificate
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setShowCompletionModal(false);
                    navigate('/profile');
                  }}
                  className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                >
                  View Profile
                </motion.button>

                <button
                  onClick={() => setShowCompletionModal(false)}
                  className="w-full text-gray-500 py-2 text-sm hover:text-gray-700 transition-colors"
                >
                  Continue Learning
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LearningWorkspaceSimple;
