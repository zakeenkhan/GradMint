import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  DollarSign, 
  Pause, 
  Play,
  HelpCircle,
  User,
  Settings
} from 'lucide-react';

interface Task {
  id: number;
  title: string;
  status: string;
  isProject: boolean;
}

interface User {
  selectedSkill: string;
  currentTask: number;
  walletBalance: number;
  completedTasks: number[];
}

interface TaskMarketplaceHeaderProps {
  user: User;
  currentTaskData: Task | null;
  isTaskActive: boolean;
  isPaused: boolean;
  onPauseTask: () => void;
  onRequestHelp: () => void;
}

const TaskMarketplaceHeader: React.FC<TaskMarketplaceHeaderProps> = ({
  user,
  currentTaskData,
  isTaskActive,
  isPaused,
  onPauseTask,
  onRequestHelp
}) => {
  const getSkillColor = (skill: string) => {
    const colors: Record<string, string> = {
      frontend: 'bg-blue-500',
      backend: 'bg-green-500',
      fullstack: 'bg-purple-500',
      mobile: 'bg-pink-500',
      ai: 'bg-orange-500',
      blockchain: 'bg-yellow-500',
      game: 'bg-red-500',
      devops: 'bg-indigo-500',
      uiux: 'bg-teal-500',
      qa: 'bg-gray-500'
    };
    return colors[skill] || 'bg-mint-500';
  };

  const getSkillName = (skill: string) => {
    const names: Record<string, string> = {
      frontend: 'Frontend Development',
      backend: 'Backend Development',
      fullstack: 'Full Stack Development',
      mobile: 'Mobile Development',
      ai: 'AI & Machine Learning',
      blockchain: 'Blockchain Development',
      game: 'Game Development',
      devops: 'DevOps & Cloud',
      uiux: 'UI/UX Design',
      qa: 'Quality Assurance'
    };
    return names[skill] || skill;
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 bg-white shadow-lg z-40 border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left Section - Skill Badge & Progress */}
          <div className="flex items-center space-x-6">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-mint-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">GM</span>
              </div>
              <span className="font-bold text-gray-900 hidden sm:block">GradMint</span>
            </div>

            {/* Skill Badge */}
            <div className="flex items-center space-x-3">
              <div className={`${getSkillColor(user.selectedSkill)} px-3 py-1 rounded-full flex items-center space-x-2`}>
                <Trophy className="w-4 h-4 text-white" />
                <span className="text-white text-sm font-medium">
                  {getSkillName(user.selectedSkill)}
                </span>
              </div>
              
              {/* Progress Indicator */}
              <div className="bg-gray-100 px-3 py-1 rounded-full">
                <span className="text-gray-700 text-sm font-medium">
                  Task {user.currentTask} of 20
                </span>
              </div>
            </div>
          </div>

          {/* Center Section - Current Task Status */}
          <div className="hidden md:flex items-center space-x-4">
            {currentTaskData && (
              <div className="text-center">
                <div className="text-sm text-gray-500">Current Task</div>
                <div className="font-medium text-gray-900 truncate max-w-xs">
                  {currentTaskData.title}
                </div>
                {isTaskActive && (
                  <div className="flex items-center justify-center space-x-1 mt-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-600">
                      {isPaused ? 'Paused' : 'Active'}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Section - Wallet & Actions */}
          <div className="flex items-center space-x-4">
            
            {/* Wallet Balance */}
            <motion.div 
              className="bg-mint-50 border border-mint-200 px-4 py-2 rounded-lg flex items-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <DollarSign className="w-4 h-4 text-mint-600" />
              <span className="font-semibold text-mint-700">
                ${user.walletBalance.toFixed(2)}
              </span>
            </motion.div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2">
              
              {/* Pause/Resume Task Button */}
              {isTaskActive && (
                <motion.button
                  onClick={onPauseTask}
                  className={`px-4 py-2 rounded-lg flex items-center space-x-2 text-sm font-medium transition-colors ${
                    isPaused 
                      ? 'bg-green-500 hover:bg-green-600 text-white' 
                      : 'bg-yellow-500 hover:bg-yellow-600 text-white'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isPaused ? (
                    <>
                      <Play className="w-4 h-4" />
                      <span className="hidden sm:inline">Resume</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-4 h-4" />
                      <span className="hidden sm:inline">Pause</span>
                    </>
                  )}
                </motion.button>
              )}

              {/* Request Help Button */}
              <motion.button
                onClick={onRequestHelp}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2 text-sm font-medium transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <HelpCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Help</span>
              </motion.button>

              {/* User Menu */}
              <div className="relative">
                <motion.button
                  className="bg-gray-100 hover:bg-gray-200 p-2 rounded-lg transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <User className="w-4 h-4 text-gray-700" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Progress Bar */}
        <div className="md:hidden pb-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">Progress</span>
            <span className="text-sm font-medium text-gray-900">
              {user.completedTasks.length}/20 completed
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-mint-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(user.completedTasks.length / 20) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default TaskMarketplaceHeader;
