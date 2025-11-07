import React from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  BookOpen,
  DollarSign,
  Award,
  Clock,
  CheckCircle,
  Calendar,
  AlertCircle,
  Users,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import ScrollButton from '../../components/ScrollButton';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    {
      label: 'Courses Enrolled',
      value: '3',
      icon: BookOpen,
      color: 'bg-blue-500',
      change: '+2 this month',
    },
    {
      label: 'Tasks Completed',
      value: '12',
      icon: CheckCircle,
      color: 'bg-green-500',
      change: '+5 this week',
    },
    {
      label: 'Earnings',
      value: 'PKR 25,000',
      icon: DollarSign,
      color: 'bg-yellow-500',
      change: '+PKR 8,000',
    },
    {
      label: 'Certificates',
      value: '2',
      icon: Award,
      color: 'bg-purple-500',
      change: 'Verified',
    },
  ];

  const recentActivities = [
    { type: 'course', title: 'Started React Fundamentals', time: '2 hours ago' },
    { type: 'task', title: 'Completed Landing Page Project', time: '1 day ago' },
    { type: 'payment', title: 'Received PKR 5,000 payment', time: '2 days ago' },
    { type: 'certificate', title: 'Earned HTML/CSS Certificate', time: '1 week ago' },
  ];

  const upcomingTasks = [
    { title: 'E-commerce Dashboard UI', deadline: '3 days', payout: 'PKR 8,000' },
    { title: 'Blog Website Development', deadline: '5 days', payout: 'PKR 12,000' },
    { title: 'Mobile App Mockup', deadline: '1 week', payout: 'PKR 6,000' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8">
      <ScrollButton />
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl sm:text-3xl font-poppins font-bold text-gray-900">
            Welcome back, {user?.name || 'Student'}! 👋
          </h1>
          <p className="text-sm sm:text-base text-gray-600 mt-2">
            Track your progress and continue your learning journey
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md p-4 sm:p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-xs text-gray-500">{stat.change}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{stat.value}</h3>
              <p className="text-gray-600 text-xs sm:text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Recent Activities */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bg-white rounded-xl shadow-md p-4 sm:p-6"
          >
            <h2 className="text-lg sm:text-xl font-poppins font-semibold text-gray-900 mb-4">
              Recent Activities
            </h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-2 sm:py-3 border-b last:border-0">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-mint-500 rounded-full"></div>
                    <div>
                      <p className="text-sm sm:text-base text-gray-900 font-medium">{activity.title}</p>
                      <p className="text-gray-500 text-xs sm:text-sm">{activity.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Tasks */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-md p-4 sm:p-6"
          >
            <h2 className="text-lg sm:text-xl font-poppins font-semibold text-gray-900 mb-4">
              Upcoming Tasks
            </h2>
            <div className="space-y-4">
              {upcomingTasks.map((task, index) => (
                <div key={index} className="border-l-4 border-mint-500 pl-4 py-2">
                  <h4 className="font-medium text-gray-900">{task.title}</h4>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-sm text-gray-500 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {task.deadline}
                    </span>
                    <span className="text-sm font-semibold text-mint-600">
                      {task.payout}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Progress Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 sm:mt-8 bg-gradient-to-r from-mint-500 to-mint-600 rounded-xl shadow-md p-4 sm:p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-poppins font-semibold mb-2">
                Your Learning Progress
              </h3>
              <p className="text-white/90">
                You're 65% closer to becoming a certified professional!
              </p>
              <div className="mt-4">
                <div className="bg-white/20 rounded-full h-3 w-full">
                  <div className="bg-white rounded-full h-3 w-[65%]"></div>
                </div>
              </div>
            </div>
            <TrendingUp className="h-16 w-16 text-white/20" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
