import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  Circle, 
  Lock, 
  Star,
  Clock,
  DollarSign
} from 'lucide-react';

interface Task {
  id: number;
  title: string;
  payout: number;
  status: 'locked' | 'available' | 'in-progress' | 'submitted' | 'approved' | 'revision-needed';
  isProject: boolean;
}

interface TaskTimelineProps {
  tasks: Task[];
  currentTask: number;
  completedTasks: number[];
}

const TaskTimeline: React.FC<TaskTimelineProps> = ({
  tasks,
  currentTask,
  completedTasks
}) => {
  const getTaskStatus = (task: Task) => {
    if (completedTasks.includes(task.id)) return 'completed';
    if (task.id === currentTask) return 'current';
    if (task.id < currentTask || (task.id === 1)) return 'available';
    return 'locked';
  };

  const getStatusIcon = (task: Task) => {
    const status = getTaskStatus(task);
    
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'current':
        return (
          <div className="w-6 h-6 bg-mint-500 rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
          </div>
        );
      case 'available':
        return <Circle className="w-6 h-6 text-blue-500" />;
      case 'locked':
      default:
        return <Lock className="w-6 h-6 text-gray-400" />;
    }
  };

  const getStatusColor = (task: Task) => {
    const status = getTaskStatus(task);
    
    switch (status) {
      case 'completed':
        return 'border-green-500 bg-green-50';
      case 'current':
        return 'border-mint-500 bg-mint-50 ring-2 ring-mint-200';
      case 'available':
        return 'border-blue-500 bg-blue-50';
      case 'locked':
      default:
        return 'border-gray-300 bg-gray-50';
    }
  };

  const getTextColor = (task: Task) => {
    const status = getTaskStatus(task);
    
    switch (status) {
      case 'completed':
        return 'text-green-900';
      case 'current':
        return 'text-mint-900';
      case 'available':
        return 'text-blue-900';
      case 'locked':
      default:
        return 'text-gray-500';
    }
  };

  // Group tasks into regular tasks (1-15) and projects (16-20)
  const regularTasks = tasks.slice(0, 15);
  const projectTasks = tasks.slice(15, 20);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-2">Task Progress</h3>
        <p className="text-gray-600 text-sm">
          Complete tasks sequentially to unlock the next challenge
        </p>
      </div>

      {/* Regular Tasks Timeline */}
      <div className="mb-8">
        <h4 className="text-md font-semibold text-gray-800 mb-4 flex items-center space-x-2">
          <Circle className="w-4 h-4 text-blue-500" />
          <span>Tasks 1-15</span>
        </h4>
        
        <div className="grid grid-cols-5 gap-4">
          {regularTasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className={`relative p-4 rounded-lg border-2 transition-all duration-300 hover:shadow-md ${getStatusColor(task)}`}
            >
              <div className="flex flex-col items-center space-y-2">
                {getStatusIcon(task)}
                <div className="text-center">
                  <div className={`text-sm font-medium ${getTextColor(task)}`}>
                    Task {task.id}
                  </div>
                  <div className="text-xs text-gray-500 truncate max-w-full">
                    ${task.payout}
                  </div>
                </div>
              </div>
              
              {/* Connecting Line */}
              {index < regularTasks.length - 1 && (
                <div className="absolute top-1/2 -right-2 w-4 h-0.5 bg-gray-300 transform -translate-y-1/2 z-10">
                  {completedTasks.includes(task.id) && (
                    <motion.div
                      className="h-full bg-green-500"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    />
                  )}
                </div>
              )}
              
              {/* Tooltip on Hover */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20">
                {task.title}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Tasks Section */}
      <div>
        <h4 className="text-md font-semibold text-gray-800 mb-4 flex items-center space-x-2">
          <Star className="w-4 h-4 text-purple-500" />
          <span>Final Projects (16-20)</span>
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {projectTasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (index + 15) * 0.05 }}
              className={`relative p-4 rounded-lg border-2 transition-all duration-300 hover:shadow-lg ${getStatusColor(task)}`}
            >
              <div className="flex flex-col items-center space-y-3">
                <div className="relative">
                  {getStatusIcon(task)}
                  <Star className="w-3 h-3 text-purple-500 absolute -top-1 -right-1" />
                </div>
                
                <div className="text-center">
                  <div className={`text-sm font-bold ${getTextColor(task)}`}>
                    Project {task.id - 15}
                  </div>
                  <div className="text-xs text-gray-600 mt-1 line-clamp-2">
                    {task.title.replace(`Project ${task.id - 15}: `, '')}
                  </div>
                  <div className="flex items-center justify-center space-x-1 mt-2">
                    <DollarSign className="w-3 h-3 text-green-500" />
                    <span className="text-sm font-semibold text-green-600">
                      ${task.payout}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Project Badge */}
              <div className="absolute top-2 right-2">
                <div className="bg-purple-100 text-purple-800 text-xs font-medium px-2 py-1 rounded-full">
                  PROJECT
                </div>
              </div>
              
              {/* Connecting Line for Projects */}
              {index < projectTasks.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-0.5 bg-gray-300 transform -translate-y-1/2 z-10">
                  {completedTasks.includes(task.id) && (
                    <motion.div
                      className="h-full bg-purple-500"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 0.5, delay: (index + 15) * 0.1 }}
                    />
                  )}
                </div>
              )}
              
              {/* Enhanced Tooltip for Projects */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20 max-w-xs">
                <div className="font-medium">{task.title}</div>
                <div className="text-gray-300 mt-1">Payout: ${task.payout}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Progress Summary */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-gray-600">
                {completedTasks.length} completed
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Circle className="w-4 h-4 text-mint-500" />
              <span className="text-gray-600">
                1 current
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Lock className="w-4 h-4 text-gray-400" />
              <span className="text-gray-600">
                {20 - completedTasks.length - 1} locked
              </span>
            </div>
          </div>
          
          <div className="text-right">
            <div className="font-semibold text-gray-900">
              Total Earnings Potential
            </div>
            <div className="text-mint-600 font-bold">
              ${tasks.reduce((sum, task) => sum + task.payout, 0)}
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
            <span>Progress</span>
            <span>{Math.round((completedTasks.length / 20) * 100)}% complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-mint-500 to-green-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(completedTasks.length / 20) * 100}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskTimeline;
