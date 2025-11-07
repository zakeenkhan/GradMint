import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  DollarSign, 
  Target, 
  Award, 
  User, 
  Wallet, 
  Bell, 
  ChevronRight,
  Play,
  Eye,
  BookOpen,
  Briefcase,
  TrendingUp,
  Shield,
  HelpCircle,
  MessageCircle
} from 'lucide-react';
import ScrollButton from '../../components/ScrollButton';

// Mock user state - replace with actual auth context
const mockUser = {
  hasCertificate: false, // Set to true if user came from Learning
  hasPassedEvaluation: false,
  completedTasks: 0,
  walletBalance: 0,
  skillLevel: 'Frontend Development'
};

const EarningLanding: React.FC = () => {
  const navigate = useNavigate();
  const [userState, setUserState] = useState(mockUser);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [activeSkill, setActiveSkill] = useState<string>('');
  const [activeCompletedCount, setActiveCompletedCount] = useState<number>(0);
  const [activeCurrentTaskId, setActiveCurrentTaskId] = useState<number>(0);
  const [hasActiveSession, setHasActiveSession] = useState<boolean>(false);

  // Detect active task session from localStorage and compute progress
  useEffect(() => {
    try {
      const savedSkill = localStorage.getItem('selectedSkill') || '';
      const savedCurrentTaskId = Number(localStorage.getItem('currentTaskId') || '');
      const savedCompletedTasks = localStorage.getItem('completedTasks');
      let completedCount = 0;
      if (savedCompletedTasks && savedSkill) {
        const arr: string[] = JSON.parse(savedCompletedTasks);
        completedCount = arr.filter(t => t.startsWith(savedSkill + '-')).length;
      }
      const hasSession = Boolean(savedSkill) && !Number.isNaN(savedCurrentTaskId) && savedCurrentTaskId > 0;
      setActiveSkill(savedSkill);
      setActiveCompletedCount(completedCount);
      setActiveCurrentTaskId(hasSession ? savedCurrentTaskId : 0);
      setHasActiveSession(hasSession);
    } catch (_e) {
      setHasActiveSession(false);
    }
  }, []);

  // Featured tasks carousel
  const featuredTasks = [
    {
      id: 1,
      title: "Build Responsive Landing Page",
      payout: "PKR 8,000",
      skill: "Frontend",
      eta: "3-5 days",
      difficulty: "Intermediate"
    },
    {
      id: 2,
      title: "API Integration Dashboard",
      payout: "PKR 12,000",
      skill: "Full Stack",
      eta: "5-7 days",
      difficulty: "Advanced"
    },
    {
      id: 3,
      title: "Mobile App UI Design",
      payout: "PKR 6,000",
      skill: "UI/UX",
      eta: "2-4 days",
      difficulty: "Beginner"
    }
  ];

  // Determine user eligibility state
  const getEligibilityState = () => {
    if (userState.hasCertificate) return 'certified';
    if (userState.hasPassedEvaluation) return 'eligible';
    return 'needs_evaluation';
  };

  const eligibilityState = getEligibilityState();

  // Auto-rotate featured tasks
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTaskIndex((prev) => (prev + 1) % featuredTasks.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handlePrimaryAction = () => {
    if (eligibilityState === 'certified' || eligibilityState === 'eligible') {
      navigate('/earning/marketplace');
    } else {
      navigate('/earning/evaluation');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-[100] bg-white/95 backdrop-blur-sm border-b border-gray-200"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Breadcrumb */}
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span>Home</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-mint-600 font-medium">Earning</span>
            </div>

            {/* Right section */}
            <div className="flex items-center space-x-4">
              {/* Header CTA */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePrimaryAction}
                className="bg-mint-600 text-white px-4 py-2 rounded-lg hover:bg-mint-700 transition-colors text-sm font-medium"
              >
                {eligibilityState === 'certified' || eligibilityState === 'eligible' 
                  ? 'Enter Marketplace' 
                  : 'Start Evaluation'
                }
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Active Task Progress Banner */}
      {hasActiveSession && (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div className="flex items-center justify-between bg-mint-50 border border-mint-200 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 rounded-lg bg-mint-600 text-white text-sm font-semibold">
                {activeSkill}
              </div>
              <span className="text-sm text-gray-700">Task {activeCompletedCount} of 20 completed</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-40 sm:w-56">
                <div className="w-full h-2 rounded-full bg-mint-100 overflow-hidden">
                  <div
                    className="h-full bg-mint-500 transition-all"
                    style={{ width: `${Math.min(100, (activeCompletedCount / 20) * 100)}%` }}
                  />
                </div>
              </div>
              <button
                onClick={() => navigate('/earning/marketplace')}
                className="bg-mint-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-mint-700"
              >
                Continue Task
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Panel */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-poppins font-bold text-navy-900 mb-6">
                Earn Real Experience —{' '}
                <span className="text-mint-600">Get Paid</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
                Complete skill-aligned tasks and projects, earn verified payouts, 
                and get visible to Islamabad companies.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePrimaryAction}
                  className="bg-mint-600 text-white px-8 py-4 rounded-lg hover:bg-mint-700 transition-all duration-200 font-semibold text-lg flex items-center justify-center space-x-2"
                >
                  <span>
                    {eligibilityState === 'certified' || eligibilityState === 'eligible' 
                      ? 'Enter Marketplace' 
                      : 'Start Evaluation'
                    }
                  </span>
                  <ChevronRight className="w-5 h-5" />
                </motion.button>

                <button 
                  onClick={() => navigate('/earning/marketplace')}
                  className="border-2 border-mint-600 text-mint-600 px-8 py-4 rounded-lg hover:bg-mint-50 transition-colors font-semibold text-lg"
                >
                  Explore Marketplace
                </button>
              </div>
            </motion.div>

            {/* Right Panel - Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-mint-50 to-blue-50 rounded-2xl p-8 relative overflow-hidden">
                {/* Animated Progress Ring */}
                <div className="absolute top-6 right-6">
                  <div className="relative w-16 h-16">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="transparent"
                        className="text-gray-200"
                      />
                      <motion.circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="transparent"
                        strokeDasharray={`${2 * Math.PI * 28}`}
                        strokeDashoffset={`${2 * Math.PI * 28 * (1 - userState.completedTasks / 20)}`}
                        className="text-mint-600"
                        initial={{ strokeDashoffset: `${2 * Math.PI * 28}` }}
                        animate={{ strokeDashoffset: `${2 * Math.PI * 28 * (1 - userState.completedTasks / 20)}` }}
                        transition={{ duration: 2, delay: 1 }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-bold text-navy-900">{userState.completedTasks}/20</span>
                    </div>
                  </div>
                </div>

                {/* Graduate Illustration */}
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-mint-100 rounded-full flex items-center justify-center">
                    <Briefcase className="w-16 h-16 text-mint-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-navy-900 mb-2">Complete Tasks</h3>
                  <p className="text-gray-600 text-sm">Build your portfolio while earning</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Eligibility Banner */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            {eligibilityState === 'certified' && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-green-900">Certificate Verified</h3>
                    <p className="text-green-700">You can enter the marketplace directly</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/earning/marketplace')}
                  className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Enter Marketplace
                </button>
              </div>
            )}

            {eligibilityState === 'needs_evaluation' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-yellow-900">Evaluation Required</h3>
                    <p className="text-yellow-700">Take our skill assessment to get started</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/earning/evaluation')}
                  className="bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  Take Test
                </button>
              </div>
            )}

            {eligibilityState === 'eligible' && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Target className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-blue-900">Ready to Earn</h3>
                    <p className="text-blue-700">You're eligible to start taking tasks</p>
                  </div>
                </div>
                <button 
                  onClick={() => navigate('/earning/marketplace')}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Start Tasks
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* How Earning Works */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-poppins font-bold text-navy-900 mb-4">
              How Earning Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow our structured path from evaluation to employment
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: BookOpen, title: 'Evaluate', desc: 'Pass skill assessment' },
              { icon: Target, title: 'Task Flow', desc: '20 staged tasks' },
              { icon: Briefcase, title: 'Projects', desc: 'Final 5 projects' },
              { icon: Award, title: 'Portfolio & Hire', desc: 'Get discovered' }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center relative"
              >
                <div className="w-16 h-16 bg-mint-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8 text-mint-600" />
                </div>
                <h3 className="text-lg font-semibold text-navy-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
                
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
                      className="h-0.5 bg-mint-300 origin-left"
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-poppins font-bold text-navy-900 mb-4">
              Quick Access
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: BookOpen, title: 'Evaluation Test Rules', desc: 'Learn about assessment criteria' },
              { icon: Target, title: 'Task Marketplace', desc: 'Browse available tasks' },
              { icon: Clock, title: 'My Tasks', desc: 'Track your progress' },
              { icon: Wallet, title: 'Wallet & Withdraw', desc: 'Manage your earnings' },
              { icon: User, title: 'Build Profile', desc: 'Showcase your skills' },
              { icon: HelpCircle, title: 'Support', desc: 'Get help when needed' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                <div className="w-12 h-12 bg-mint-100 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-mint-600" />
                </div>
                <h3 className="text-lg font-semibold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Task Preview */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-poppins font-bold text-navy-900 mb-4">
              Featured Tasks
            </h2>
            <p className="text-lg text-gray-600">
              Highlighted opportunities in {userState.skillLevel}
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              key={currentTaskIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-xl shadow-lg p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-navy-900 mb-2">
                    {featuredTasks[currentTaskIndex].title}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="bg-mint-100 text-mint-700 px-2 py-1 rounded">
                      {featuredTasks[currentTaskIndex].skill}
                    </span>
                    <span>{featuredTasks[currentTaskIndex].eta}</span>
                    <span>{featuredTasks[currentTaskIndex].difficulty}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-mint-600 mb-2">
                    {featuredTasks[currentTaskIndex].payout}
                  </div>
                  <button className="flex items-center space-x-2 text-mint-600 hover:text-mint-700 transition-colors">
                    <Eye className="w-4 h-4" />
                    <span>Preview</span>
                  </button>
                </div>
              </div>

              {/* Carousel Dots */}
              <div className="flex justify-center space-x-2">
                {featuredTasks.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTaskIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentTaskIndex ? 'bg-mint-600 w-6' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rules & Warnings Panel */}
      <section className="py-16 bg-red-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-xl border-l-4 border-red-500 p-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-red-900 mb-4">Important: Evaluation Rules</h3>
                  
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <p className="text-red-800 font-semibold">
                      ⚠️ Keep this window active. Switching or minimizing will cancel your attempt.
                    </p>
                  </div>

                  <div className="space-y-4 text-gray-700">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-mint-600 rounded-full mt-2 flex-shrink-0"></div>
                      <p><strong>Test Format:</strong> 10 MCQs, 10 theory questions, 5 practical challenges</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-mint-600 rounded-full mt-2 flex-shrink-0"></div>
                      <p>
                        <strong>Time Limit:</strong> 120 minutes overall cap.
                        Per-question limits: MCQ 1 min each (≈10 min total), Theory 5 min each (≈50 min total), Practical 15 min each (≈75 min total).
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-mint-600 rounded-full mt-2 flex-shrink-0"></div>
                      <p><strong>Passing Score:</strong> 80% minimum in both sections</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-mint-600 rounded-full mt-2 flex-shrink-0"></div>
                      <p><strong>Retake Policy:</strong> Wait 3 days before retaking if failed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

        {/* Chatbot Quick Link */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: "spring" }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 w-14 h-14 bg-mint-600 rounded-full flex items-center justify-center shadow-lg hover:bg-mint-700 transition-colors z-50"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </motion.button>
      <ScrollButton />
    </div>
  );
};

export default EarningLanding;
