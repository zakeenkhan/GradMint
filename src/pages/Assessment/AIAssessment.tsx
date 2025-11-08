import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, 
  Home,
  ArrowLeft,
  ArrowRight,
  Award,
  Target,
  Clock,
  TrendingUp,
  BookOpen,
  Code,
  Palette,
  Database,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Shield,
  Gamepad2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Question {
  id: number;
  type: 'multiple-choice' | 'slider' | 'text' | 'skill-rating';
  title: string;
  question: string;
  options?: string[];
  min?: number;
  max?: number;
  placeholder?: string;
  skills?: string[];
}

interface AssessmentResult {
  personalityType: string;
  recommendedPaths: Array<{
    title: string;
    description: string;
    icon: any;
    color: string;
    match: number;
    earning?: string;
    timeline?: string;
    courses?: string[];
  }>;
  strengths: string[];
  nextSteps: string[];
}

const AIAssessment: React.FC = () => {
  const navigate = useNavigate();
  
  // State management
  const [currentStep, setCurrentStep] = useState<'intro' | 'assessment' | 'completion'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [inputValue, setInputValue] = useState('');
  const [sliderValue, setSliderValue] = useState(80);
  const [results, setResults] = useState<AssessmentResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Assessment questions
  const questions: Question[] = [
    {
      id: 1,
      type: 'multiple-choice',
      title: 'Career Goal',
      question: "What's your main goal with technology?",
      options: [
        "Find my perfect tech career path",
        "Learn new skills to advance my career",
        "Start earning money with tech skills",
        "Explore what's possible in technology"
      ]
    },
    {
      id: 2,
      type: 'multiple-choice',
      title: 'Experience Level',
      question: "What's your current experience with technology?",
      options: [
        "Complete beginner - never coded before",
        "Basic knowledge - tried some tutorials",
        "Some experience - built small projects",
        "Experienced - ready for advanced topics"
      ]
    },
    {
      id: 3,
      type: 'multiple-choice',
      title: 'Background',
      question: "What's your educational background or current situation?",
      options: [
        "Recent graduate looking for direction",
        "Student wanting to learn practical skills",
        "Professional seeking career change",
        "Freelancer wanting to expand services"
      ]
    },
    {
      id: 4,
      type: 'multiple-choice',
      title: 'Course Interest',
      question: "Which course interests you the most?",
      options: [
        "React Fundamentals - Building modern web interfaces",
        "Advanced TypeScript - Complex technical solutions",
        "Full Stack Development - Complete web applications",
        "Python for Data Science - Data analysis and insights",
        "UI/UX Design Principles - User-friendly experiences",
        "Machine Learning Basics - AI and predictive models",
        "Next.js & Server Components - Modern full-stack apps",
        "AI & ChatGPT Integration - Intelligent applications",
        "Blockchain & Web3 Development - Decentralized apps",
        "DevOps & Cloud Computing - Scalable infrastructure",
        "Cybersecurity Fundamentals - Ethical hacking & security",
        "Mobile App Development - React Native",
        "Deep Learning & Neural Networks - Advanced AI",
        "GraphQL & Modern APIs - Efficient backend services",
        "Flutter - Cross Platform Development",
        "Advanced System Design - Scalable distributed systems",
        "Data Engineering with Apache Spark - Big data pipelines",
        "Game Development with Unity - 2D/3D games",
        "Figma to Code - Design Implementation",
        "Microservices Architecture - Node.js & Docker"
      ]
    },
    {
      id: 5,
      type: 'multiple-choice',
      title: 'Time Commitment',
      question: "How much time can you dedicate to learning each week?",
      options: [
        "2-5 hours (part-time learning)",
        "5-10 hours (serious commitment)",
        "10-15 hours (intensive learning)",
        "15+ hours (full-time focus)"
      ]
    },
    {
      id: 6,
      type: 'slider',
      title: 'Income Goal',
      question: "What's your target monthly income goal? (in PKR thousands)",
      min: 30,
      max: 200
    },
    {
      id: 7,
      type: 'multiple-choice',
      title: 'Timeline',
      question: "When do you want to start earning from your tech skills?",
      options: [
        "Within 3 months - I need income soon",
        "3-6 months - reasonable timeline",
        "6-12 months - I want to learn properly",
        "1+ years - I'm focused on mastery first"
      ]
    },
    {
      id: 8,
      type: 'multiple-choice',
      title: 'Learning Style',
      question: "What's your preferred learning approach?",
      options: [
        "Hands-on projects and practical exercises",
        "Video tutorials and guided lessons",
        "Reading documentation and self-study",
        "Interactive coding challenges"
      ]
    },
    {
      id: 9,
      type: 'multiple-choice',
      title: 'Career Focus',
      question: "What's your primary career interest?",
      options: [
        "Web Development - Frontend/Backend",
        "Data Science & Analytics",
        "UI/UX Design",
        "Software Engineering & Programming",
        "Mobile App Development",
        "DevOps & Cloud Computing"
      ]
    },
    {
      id: 10,
      type: 'text',
      title: 'Motivation',
      question: "What motivates you most about learning technology?",
      placeholder: "e.g., financial freedom, creative expression, solving problems..."
    }
  ];

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleAnswer = (answer: any) => {
    setAnswers(prev => ({ ...prev, [currentQuestion]: answer }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate processing
    setTimeout(() => {
      generateResults();
      setCurrentStep('completion');
      setIsSubmitting(false);
    }, 2000);
  };

  const generateResults = () => {
    // Intelligent analysis based on user answers
    const userAnswers = answers;
    const allPaths = [
      {
        title: "React Development",
        description: "Master React fundamentals and build modern, interactive web interfaces",
        icon: Code,
        color: "from-blue-500 to-blue-600",
        baseMatch: 70,
        keywords: ["React", "web interfaces", "Frontend", "websites"],
        courses: ["React Fundamentals", "Next.js & Server Components", "Advanced TypeScript"],
        earning: "PKR 80,000 - 150,000/month",
        timeline: "4-6 months"
      },
      {
        title: "UI/UX Design",
        description: "Design intuitive and engaging user experiences that users love",
        icon: Palette,
        color: "from-pink-500 to-pink-600",
        baseMatch: 65,
        keywords: ["Design", "experiences", "user-friendly", "UI/UX", "Figma"],
        courses: ["UI/UX Design Principles", "Figma to Code - Design Implementation"],
        earning: "PKR 70,000 - 140,000/month",
        timeline: "3-5 months"
      },
      {
        title: "Full-Stack Development",
        description: "Build complete web applications from database to user interface",
        icon: Database,
        color: "from-green-500 to-green-600",
        baseMatch: 75,
        keywords: ["Full Stack", "web applications", "complete", "Next.js", "Microservices"],
        courses: ["Full Stack Development", "Next.js & Server Components", "GraphQL & Modern APIs", "Microservices Architecture"],
        earning: "PKR 100,000 - 200,000/month",
        timeline: "6-8 months"
      },
      {
        title: "Data Science & Analytics",
        description: "Extract insights from data and build predictive models with Python and ML",
        icon: TrendingUp,
        color: "from-purple-500 to-purple-600",
        baseMatch: 60,
        keywords: ["Data Science", "Python", "insights", "Machine Learning", "data analysis", "Apache Spark"],
        courses: ["Python for Data Science", "Machine Learning Basics", "Data Engineering with Apache Spark"],
        earning: "PKR 120,000 - 250,000/month",
        timeline: "5-7 months"
      },
      {
        title: "AI & Machine Learning",
        description: "Build intelligent applications with AI, ChatGPT, and deep learning",
        icon: Brain,
        color: "from-indigo-500 to-indigo-600",
        baseMatch: 68,
        keywords: ["AI", "ChatGPT", "Neural Networks", "Deep Learning", "Intelligent applications"],
        courses: ["AI & ChatGPT Integration", "Machine Learning Basics", "Deep Learning & Neural Networks"],
        earning: "PKR 150,000 - 300,000/month",
        timeline: "6-9 months"
      },
      {
        title: "Mobile App Development",
        description: "Create cross-platform mobile apps for iOS and Android",
        icon: Code,
        color: "from-cyan-500 to-cyan-600",
        baseMatch: 70,
        keywords: ["Mobile", "React Native", "Flutter", "Cross Platform"],
        courses: ["Mobile App Development - React Native", "Flutter - Cross Platform Development"],
        earning: "PKR 90,000 - 180,000/month",
        timeline: "5-7 months"
      },
      {
        title: "Blockchain & Web3",
        description: "Master blockchain technology and build decentralized applications",
        icon: Database,
        color: "from-orange-500 to-orange-600",
        baseMatch: 65,
        keywords: ["Blockchain", "Web3", "Decentralized", "Smart contracts"],
        courses: ["Blockchain & Web3 Development"],
        earning: "PKR 130,000 - 250,000/month",
        timeline: "6-8 months"
      },
      {
        title: "DevOps & Cloud",
        description: "Deploy and manage scalable applications with modern DevOps practices",
        icon: Cloud,
        color: "from-teal-500 to-teal-600",
        baseMatch: 68,
        keywords: ["DevOps", "Cloud", "Docker", "Kubernetes", "infrastructure"],
        courses: ["DevOps & Cloud Computing", "Microservices Architecture"],
        earning: "PKR 110,000 - 220,000/month",
        timeline: "5-7 months"
      },
      {
        title: "Cybersecurity",
        description: "Protect applications and systems from security threats",
        icon: Shield,
        color: "from-red-500 to-red-600",
        baseMatch: 66,
        keywords: ["Cybersecurity", "security", "Ethical hacking", "protection"],
        courses: ["Cybersecurity Fundamentals"],
        earning: "PKR 100,000 - 200,000/month",
        timeline: "4-6 months"
      },
      {
        title: "Software Engineering",
        description: "Master advanced programming, system design, and software architecture",
        icon: Code,
        color: "from-violet-500 to-violet-600",
        baseMatch: 72,
        keywords: ["TypeScript", "Programming", "System Design", "Software Engineering", "distributed systems"],
        courses: ["Advanced TypeScript", "Advanced System Design", "Microservices Architecture"],
        earning: "PKR 120,000 - 250,000/month",
        timeline: "6-8 months"
      },
      {
        title: "Game Development",
        description: "Create engaging 2D and 3D games with Unity engine",
        icon: Gamepad2,
        color: "from-pink-500 to-pink-600",
        baseMatch: 64,
        keywords: ["Game", "Unity", "2D", "3D"],
        courses: ["Game Development with Unity"],
        earning: "PKR 80,000 - 160,000/month",
        timeline: "5-7 months"
      },
      {
        title: "Backend Development",
        description: "Build robust APIs and backend services with modern technologies",
        icon: Database,
        color: "from-emerald-500 to-emerald-600",
        baseMatch: 70,
        keywords: ["Backend", "APIs", "GraphQL", "Microservices", "Node.js"],
        courses: ["GraphQL & Modern APIs", "Microservices Architecture", "Full Stack Development"],
        earning: "PKR 95,000 - 190,000/month",
        timeline: "5-7 months"
      }
    ];

    // Calculate match scores based on user responses
    const scoredPaths = allPaths.map(path => {
      let matchScore = path.baseMatch;
      
      // Analyze answers for keyword matches
      Object.values(userAnswers).forEach(answer => {
        if (typeof answer === 'string') {
          path.keywords.forEach(keyword => {
            if (answer.toLowerCase().includes(keyword.toLowerCase())) {
              matchScore += 15;
            }
          });
        }
      });

      return { ...path, match: Math.min(99, Math.max(60, matchScore)) };
    });

    // Sort by match score and take top 3
    const topPaths = scoredPaths
      .sort((a, b) => b.match - a.match)
      .slice(0, 3);

    setResults({
      personalityType: "Tech Enthusiast",
      recommendedPaths: topPaths,
      strengths: ["Problem-solving", "Quick learner", "Goal-oriented"],
      nextSteps: [
        `Enroll in "${topPaths[0].courses?.[0]}" course`,
        "Complete hands-on projects",
        "Build a portfolio",
        "Apply for opportunities"
      ]
    });
  };

  const renderQuestionInput = () => {
    const question = questions[currentQuestion];
    
    switch (question.type) {
      case 'multiple-choice':
        return (
          <div className="space-y-3">
            {question.options?.map((option, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(option)}
                className={`w-full p-3 sm:p-4 text-left border-2 rounded-xl transition-all duration-200 ${
                  answers[currentQuestion] === option
                    ? 'border-mint-500 bg-mint-50 text-mint-700'
                    : 'border-gray-200 hover:border-mint-300 hover:bg-mint-25'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-5 h-5 border-2 rounded-full mr-3 flex items-center justify-center ${
                    answers[currentQuestion] === option
                      ? 'border-mint-500 bg-mint-500'
                      : 'border-gray-300'
                  }`}>
                    {answers[currentQuestion] === option && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </motion.button>
            ))}
          </div>
        );

      case 'slider':
        return (
          <div className="bg-white p-4 sm:p-6 rounded-xl border-2 border-gray-200">
            <div className="flex justify-between text-sm text-gray-500 mb-4">
              <span>PKR {question.min}k</span>
              <span>PKR {question.max}k</span>
            </div>
            <input
              type="range"
              min={question.min}
              max={question.max}
              value={answers[currentQuestion] || sliderValue}
              onChange={(e) => {
                const value = Number(e.target.value);
                setSliderValue(value);
                handleAnswer(value);
              }}
              className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-center mt-4">
              <span className="text-2xl font-bold text-mint-600">
                PKR {answers[currentQuestion] || sliderValue}k/month
              </span>
            </div>
          </div>
        );

      case 'text':
        return (
          <div className="bg-white p-4 sm:p-6 rounded-xl border-2 border-gray-200">
            <textarea
              value={answers[currentQuestion] || inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                handleAnswer(e.target.value);
              }}
              placeholder={question.placeholder}
              className="w-full h-32 p-3 sm:p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-mint-500"
            />
          </div>
        );

      default:
        return null;
    }
  };

  if (currentStep === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-mint-50 via-blue-50 to-purple-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto text-center px-6"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="mb-8"
          >
            <Brain className="w-24 h-24 text-mint-600 mx-auto" />
          </motion.div>
          
          <h1 className="text-4xl font-poppins font-bold text-gray-900 mb-6">
            Career Path Assessment
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Discover your ideal tech career through our comprehensive evaluation system. 
            Answer 10 questions to get personalized course recommendations.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <Clock className="w-8 h-8 text-mint-600 mx-auto mb-2" />
              <h3 className="font-semibold mb-1">7 Minutes</h3>
              <p className="text-sm text-gray-600">Quick evaluation</p>
            </div>
            <div className="text-center">
              <Target className="w-8 h-8 text-mint-600 mx-auto mb-2" />
              <h3 className="font-semibold mb-1">10 Questions</h3>
              <p className="text-sm text-gray-600">Comprehensive analysis</p>
            </div>
            <div className="text-center">
              <Award className="w-8 h-8 text-mint-600 mx-auto mb-2" />
              <h3 className="font-semibold mb-1">Personalized</h3>
              <p className="text-sm text-gray-600">Custom recommendations</p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentStep('assessment')}
            className="bg-gradient-to-r from-mint-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Start Assessment
            <ArrowRight className="inline-block w-5 h-5 ml-2" />
          </motion.button>
        </motion.div>
      </div>
    );
  }

  if (currentStep === 'completion' && results) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-mint-50 via-blue-50 to-purple-50 py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => navigate('/learning')}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Learning
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <Home className="w-5 h-5 mr-2" />
              Home
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            {/* Results Header */}
            <div className="text-center mb-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
              >
                <Award className="w-20 h-20 text-mint-600 mx-auto mb-6" />
              </motion.div>
              
              <h1 className="text-4xl font-poppins font-bold text-gray-900 mb-4">
                Assessment Complete! 🎉
              </h1>
              <p className="text-xl text-gray-600">
                Based on your responses, here are your personalized recommendations
              </p>
            </div>

            {/* Recommended Paths */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Your Perfect Learning Paths
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {results.recommendedPaths.map((path, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
                    onClick={() => {
                      localStorage.setItem('selectedCareerPath', JSON.stringify({
                        title: path.title,
                        courses: path.courses,
                        match: path.match
                      }));
                      // Find the first recommended course ID and redirect to purchase
                      const courseMapping: Record<string, number> = {
                        'React Fundamentals': 1,
                        'Advanced TypeScript': 2,
                        'Full Stack Development': 3,
                        'Python for Data Science': 4,
                        'UI/UX Design Principles': 5,
                        'Machine Learning Basics': 6,
                        'Next.js & Server Components': 7,
                        'AI & ChatGPT Integration': 8,
                        'Blockchain & Web3 Development': 9,
                        'DevOps & Cloud Computing': 10,
                        'Cybersecurity Fundamentals': 11,
                        'Mobile App Development - React Native': 12,
                        'Deep Learning & Neural Networks': 13,
                        'GraphQL & Modern APIs': 14,
                        'Flutter - Cross Platform Development': 15,
                        'Advanced System Design': 16,
                        'Data Engineering with Apache Spark': 17,
                        'Game Development with Unity': 18,
                        'Figma to Code - Design Implementation': 19,
                        'Microservices Architecture': 20
                      };
                      
                      const firstCourse = path.courses?.[0];
                      const courseId = firstCourse ? courseMapping[firstCourse] : 1;
                      navigate(`/payment/${courseId}`);
                    }}
                  >
                    <div className={`h-32 bg-gradient-to-br ${path.color} p-6 text-white relative`}>
                      <path.icon className="w-12 h-12 mb-2" />
                      <div className="absolute top-4 right-4">
                        <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">
                          {path.match}% match
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{path.title}</h3>
                      <p className="text-gray-600 mb-4">{path.description}</p>
                      
                      <div className="mb-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Earning:</span>
                          <span className="font-semibold text-green-600">{path.earning}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Timeline:</span>
                          <span className="font-semibold text-blue-600">{path.timeline}</span>
                        </div>
                      </div>
                      
                      <button className="w-full bg-gradient-to-r from-mint-600 to-mint-700 text-white py-3 rounded-lg hover:from-mint-700 hover:to-mint-800 transition-all duration-200 font-semibold">
                        Enroll Now
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/courses')}
                className="bg-gradient-to-r from-mint-600 to-mint-700 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-mint-700 hover:to-mint-800 transition-all duration-200 flex items-center justify-center shadow-lg"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Browse All Courses
              </button>
              <button
                onClick={() => window.location.reload()}
                className="bg-white border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Retake Assessment
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-mint-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/learning')}
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Learning Module
              </button>
              <div className="text-sm text-gray-500">
                Question {currentQuestion + 1} of {questions.length}
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="flex-1 max-w-md mx-8">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.5 }}
                  className="bg-mint-600 h-2 rounded-full"
                />
              </div>
              <div className="text-xs text-gray-500 mt-1 text-center">
                {Math.round(progress)}% Complete
              </div>
            </div>
            
            <button
              onClick={() => navigate('/')}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <Home className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8"
            >
              {/* Question Header */}
              <div className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-mint-100 text-mint-600 rounded-full flex items-center justify-center font-bold text-lg">
                    {currentQuestion + 1}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-semibold text-mint-600 uppercase tracking-wide">
                      {questions[currentQuestion].title}
                    </h3>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                      {questions[currentQuestion].question}
                    </h2>
                  </div>
                </div>
              </div>

              {/* Question Input */}
              <div className="mb-8">
                {renderQuestionInput()}
              </div>

              {/* Navigation */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                <button
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="w-full sm:w-auto flex items-center justify-center px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 mr-2" />
                  Previous
                </button>

                <div className="order-last sm:order-none flex justify-center sm:justify-center space-x-2">
                  {questions.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentQuestion(idx)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        idx === currentQuestion
                          ? 'bg-mint-600'
                          : answers[idx] !== undefined
                          ? 'bg-mint-300'
                          : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNext}
                  disabled={answers[currentQuestion] === undefined}
                  className="w-full sm:w-auto flex items-center justify-center px-6 py-3 bg-mint-600 text-white rounded-lg hover:bg-mint-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow"
                >
                  {currentQuestion === questions.length - 1 ? (
                    isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                        Processing...
                      </>
                    ) : (
                      'Complete Assessment'
                    )
                  ) : (
                    <>
                      Next
                      <ChevronRight className="w-5 h-5 ml-2" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AIAssessment;
