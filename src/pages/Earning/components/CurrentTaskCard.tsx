import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Clock, 
  DollarSign, 
  FileText, 
  CheckCircle, 
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Upload,
  AlertCircle
} from 'lucide-react';

interface Task {
  id: number;
  title: string;
  description: string;
  payout: number;
  estimatedTime: string;
  deliverables: string[];
  acceptanceCriteria: string[];
  requiredAssets: string[];
  suggestedTopics: Array<{
    title: string;
    url: string;
    type: 'article' | 'video' | 'lesson';
  }>;
  status: 'locked' | 'available' | 'in-progress' | 'submitted' | 'approved' | 'revision-needed';
  isProject: boolean;
  projectBrief?: string;
  multiStepDeliverables?: string[];
}

interface CurrentTaskCardProps {
  task: Task | null;
  isTaskActive: boolean;
  isPaused: boolean;
  onStartTask: () => void;
  onContinueTask: () => void;
  onSubmitTask: () => void;
}

const CurrentTaskCard: React.FC<CurrentTaskCardProps> = ({
  task,
  isTaskActive,
  isPaused,
  onStartTask,
  onContinueTask,
  onSubmitTask
}) => {
  const [showSuggestedTopics, setShowSuggestedTopics] = useState(false);
  const [showDeliverables, setShowDeliverables] = useState(false);
  const [showAcceptanceCriteria, setShowAcceptanceCriteria] = useState(false);

  if (!task) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Task Available</h3>
        <p className="text-gray-600">Complete your evaluation test to unlock tasks.</p>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      available: 'bg-green-100 text-green-800 border-green-200',
      'in-progress': 'bg-blue-100 text-blue-800 border-blue-200',
      submitted: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      approved: 'bg-mint-100 text-mint-800 border-mint-200',
      'revision-needed': 'bg-red-100 text-red-800 border-red-200',
      locked: 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colors[status] || colors.available;
  };

  const getTopicIcon = (type: string) => {
    switch (type) {
      case 'video': return '🎥';
      case 'lesson': return '📚';
      case 'article': return '📄';
      default: return '📖';
    }
  };

  const canStartTask = task.status === 'available' && !isTaskActive;
  const canContinueTask = task.status === 'in-progress' && !isTaskActive;
  const canSubmitTask = isTaskActive && !isPaused;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
    >
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h2 className="text-xl font-bold text-gray-900">{task.title}</h2>
              {task.isProject && (
                <span className="bg-purple-100 text-purple-800 text-xs font-medium px-2 py-1 rounded-full border border-purple-200">
                  PROJECT
                </span>
              )}
            </div>
            <p className="text-gray-600 mb-4">{task.description}</p>
            {task.isProject && task.projectBrief && (
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
                <h4 className="font-medium text-purple-900 mb-2">Project Brief</h4>
                <p className="text-purple-700 text-sm">{task.projectBrief}</p>
              </div>
            )}
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(task.status)}`}>
            {task.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </div>
        </div>

        {/* Task Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-5 h-5 text-mint-500" />
            <div>
              <div className="text-sm text-gray-500">Payout</div>
              <div className="font-semibold text-gray-900">${task.payout}</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-blue-500" />
            <div>
              <div className="text-sm text-gray-500">Estimated Time</div>
              <div className="font-semibold text-gray-900">{task.estimatedTime}</div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-purple-500" />
            <div>
              <div className="text-sm text-gray-500">Deliverables</div>
              <div className="font-semibold text-gray-900">{task.deliverables.length} items</div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="p-6 space-y-6">
        
        {/* Suggested Topics Accordion */}
        <div className="border border-gray-200 rounded-lg">
          <button
            onClick={() => setShowSuggestedTopics(!showSuggestedTopics)}
            className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-mint-500" />
              <span className="font-medium text-gray-900">Suggested Topics</span>
              <span className="text-sm text-gray-500">({task.suggestedTopics.length} resources)</span>
            </div>
            {showSuggestedTopics ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
          
          <AnimatePresence>
            {showSuggestedTopics && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-t border-gray-200"
              >
                <div className="p-4 space-y-3">
                  {task.suggestedTopics.map((topic, index) => (
                    <motion.a
                      key={index}
                      href={topic.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{getTopicIcon(topic.type)}</span>
                        <div>
                          <div className="font-medium text-gray-900 group-hover:text-mint-600">
                            {topic.title}
                          </div>
                          <div className="text-sm text-gray-500 capitalize">{topic.type}</div>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-mint-500" />
                    </motion.a>
                  ))}
                  <div className="text-center pt-2">
                    <span className="text-sm text-mint-600 font-medium">
                      Study now (opens micro-lesson)
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Deliverables */}
        <div className="border border-gray-200 rounded-lg">
          <button
            onClick={() => setShowDeliverables(!showDeliverables)}
            className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-blue-500" />
              <span className="font-medium text-gray-900">Deliverables</span>
            </div>
            {showDeliverables ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
          
          <AnimatePresence>
            {showDeliverables && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-t border-gray-200"
              >
                <div className="p-4">
                  <ul className="space-y-2">
                    {(task.isProject && task.multiStepDeliverables ? task.multiStepDeliverables : task.deliverables).map((deliverable, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Acceptance Criteria */}
        <div className="border border-gray-200 rounded-lg">
          <button
            onClick={() => setShowAcceptanceCriteria(!showAcceptanceCriteria)}
            className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="font-medium text-gray-900">Acceptance Criteria</span>
            </div>
            {showAcceptanceCriteria ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
          
          <AnimatePresence>
            {showAcceptanceCriteria && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-t border-gray-200"
              >
                <div className="p-4">
                  <ul className="space-y-2">
                    {task.acceptanceCriteria.map((criteria, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{criteria}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-6 border-t border-gray-100 bg-gray-50">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="text-sm text-gray-600">
            {isTaskActive && (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>{isPaused ? 'Task Paused' : 'Task Active'}</span>
              </div>
            )}
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
            {canStartTask && (
              <motion.button
                onClick={onStartTask}
                className="bg-mint-500 hover:bg-mint-600 text-white px-6 py-3 rounded-lg flex items-center justify-center space-x-2 font-medium transition-colors w-full sm:w-auto whitespace-nowrap"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play className="w-5 h-5" />
                <span>Start Task</span>
              </motion.button>
            )}
            
            {canContinueTask && (
              <motion.button
                onClick={onContinueTask}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center justify-center space-x-2 font-medium transition-colors w-full sm:w-auto whitespace-nowrap"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Play className="w-5 h-5" />
                <span>Continue Task</span>
              </motion.button>
            )}
            
            {canSubmitTask && (
              <motion.button
                onClick={onSubmitTask}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg flex items-center justify-center space-x-2 font-medium transition-colors w-full sm:w-auto whitespace-nowrap"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Upload className="w-5 h-5" />
                <span>Submit Task</span>
              </motion.button>
            )}
            
            {task.status === 'locked' && (
              <div className="text-sm text-gray-500 italic">
                Complete previous task to unlock this one.
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CurrentTaskCard;
