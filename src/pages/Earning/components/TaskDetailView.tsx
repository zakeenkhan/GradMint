import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle,
  Lock,
  Clock,
  DollarSign,
  Play,
  FileText,
  Code,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Target,
  Award,
  Star
} from 'lucide-react';

interface Task {
  id: number;
  title: string;
  description: string;
  payout: number;
  estimatedTime: string;
  deliverables: string[];
  acceptanceCriteria: string[];
  attachedFiles: string[];
  suggestedTopics: { title: string; link: string }[];
  status: 'locked' | 'current' | 'inProgress' | 'submitted' | 'completed' | 'failed';
  isProject: boolean;
  projectSteps?: string[];
}

interface TaskDetailViewProps {
  tasks: Task[];
  currentTask: Task | null;
  onStartTask: (task: Task) => void;
  onOpenSubmission: () => void;
}

const TaskDetailView: React.FC<TaskDetailViewProps> = ({ 
  tasks, 
  currentTask, 
  onStartTask,
  onOpenSubmission 
}) => {
  const [expandedTopics, setExpandedTopics] = useState(false);

  // Get current and upcoming tasks
  const currentTaskData = tasks.find(t => t.status === 'current' || t.status === 'inProgress');
  const upcomingTasks = tasks.filter(t => t.status === 'locked').slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Active Task Card */}
      {currentTaskData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-[#00C896]/20"
        >
          {/* Task Header */}
          <div className="bg-gradient-to-r from-[#00C896] to-[#00A076] p-6 text-white">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  {currentTaskData.isProject && (
                    <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold flex items-center">
                      <Award className="w-3 h-3 mr-1" />
                      FINAL PROJECT
                    </span>
                  )}
                  <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold">
                    Task #{currentTaskData.id}
                  </span>
                </div>
                <h2 className="text-2xl font-bold font-['Poppins'] mb-2">
                  {currentTaskData.title}
                </h2>
                <p className="text-white/90 text-sm">
                  {currentTaskData.description}
                </p>
              </div>
              <div className="text-right">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <div className="text-2xl font-bold">{currentTaskData.payout.toLocaleString()}</div>
                  <div className="text-xs">PKR</div>
                </div>
              </div>
            </div>
          </div>

          {/* Task Details */}
          <div className="p-6 space-y-6">
            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 bg-[#F1F5F9] p-4 rounded-lg">
                <Clock className="w-5 h-5 text-[#00C896]" />
                <div>
                  <div className="text-xs text-gray-600">Estimated Time</div>
                  <div className="font-semibold text-[#071952]">{currentTaskData.estimatedTime}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 bg-[#F1F5F9] p-4 rounded-lg">
                <Target className="w-5 h-5 text-[#00C896]" />
                <div>
                  <div className="text-xs text-gray-600">Difficulty</div>
                  <div className="font-semibold text-[#071952]">
                    {currentTaskData.isProject ? 'Advanced' : 'Intermediate'}
                  </div>
                </div>
              </div>
            </div>

            {/* Deliverables */}
            <div>
              <h3 className="font-bold text-[#071952] mb-3 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-[#00C896]" />
                Deliverables
              </h3>
              <ul className="space-y-2">
                {currentTaskData.deliverables.map((item, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-[#00C896] mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Acceptance Criteria */}
            <div>
              <h3 className="font-bold text-[#071952] mb-3 flex items-center">
                <Star className="w-5 h-5 mr-2 text-[#00C896]" />
                Acceptance Criteria
              </h3>
              <ul className="space-y-2">
                {currentTaskData.acceptanceCriteria.map((criteria, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <div className="w-6 h-6 rounded-full bg-[#00C896]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-[#00C896]">{index + 1}</span>
                    </div>
                    <span className="text-sm text-gray-700">{criteria}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Attached Files */}
            {currentTaskData.attachedFiles.length > 0 && (
              <div>
                <h3 className="font-bold text-[#071952] mb-3">Attached Resources</h3>
                <div className="flex flex-wrap gap-2">
                  {currentTaskData.attachedFiles.map((file, index) => (
                    <motion.a
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      href="#"
                      className="flex items-center space-x-2 bg-[#F1F5F9] px-4 py-2 rounded-lg text-sm font-medium text-[#071952] hover:bg-[#00C896] hover:text-white transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      <span>{file}</span>
                      <ExternalLink className="w-3 h-3" />
                    </motion.a>
                  ))}
                </div>
              </div>
            )}

            {/* Suggested Topics Accordion */}
            <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setExpandedTopics(!expandedTopics)}
                className="w-full flex items-center justify-between p-4 bg-[#F1F5F9] hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center space-x-2">
                  <Code className="w-5 h-5 text-[#00C896]" />
                  <span className="font-semibold text-[#071952]">
                    Suggested Learning Topics ({currentTaskData.suggestedTopics.length})
                  </span>
                </div>
                {expandedTopics ? (
                  <ChevronUp className="w-5 h-5 text-gray-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-600" />
                )}
              </button>
              <AnimatePresence>
                {expandedTopics && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="p-4 space-y-2 bg-white"
                  >
                    {currentTaskData.suggestedTopics.map((topic, index) => (
                      <a
                        key={index}
                        href={topic.link}
                        className="flex items-center justify-between p-3 bg-[#F1F5F9] rounded-lg hover:bg-[#00C896]/10 transition-colors group"
                      >
                        <span className="text-sm font-medium text-gray-700 group-hover:text-[#00C896]">
                          {topic.title}
                        </span>
                        <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-[#00C896]" />
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 pt-4">
              {currentTaskData.status === 'current' && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onStartTask(currentTaskData)}
                  className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-[#00C896] to-[#00A076] text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-shadow"
                >
                  <Play className="w-6 h-6" />
                  <span>Start Task</span>
                </motion.button>
              )}
              {currentTaskData.status === 'inProgress' && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenSubmission}
                  className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-shadow"
                >
                  <FileText className="w-6 h-6" />
                  <span>Submit Task</span>
                </motion.button>
              )}
            </div>

            {/* Warning Message */}
            <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-4 flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800">
                <strong>Keep this window open</strong> — Switching or minimizing during active tasks may result in failure.
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Upcoming Tasks Preview */}
      {upcomingTasks.length > 0 && (
        <div>
          <h3 className="text-lg font-bold font-['Poppins'] text-[#071952] mb-4">
            Upcoming Tasks
          </h3>
          <div className="space-y-3">
            {upcomingTasks.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[#F1F5F9] rounded-lg p-4 flex items-center justify-between opacity-60"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-300 rounded-lg flex items-center justify-center">
                    <Lock className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#071952]">{task.title}</h4>
                    <p className="text-xs text-gray-600">Complete previous task to unlock</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-600">
                    PKR {task.payout.toLocaleString()}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskDetailView;
