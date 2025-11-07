import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Clock, AlertTriangle, FileText, Upload, Github } from 'lucide-react';

interface Task {
  id: number;
  title: string;
  description: string;
  deliverables: string[];
  acceptanceCriteria: string[];
  estimatedTime: string;
}

interface TaskWorkingModeProps {
  task: Task;
  onClose: () => void;
  onSubmit: () => void;
  focusWarnings: number;
}

const TaskWorkingMode: React.FC<TaskWorkingModeProps> = ({ 
  task, 
  onClose, 
  onSubmit,
  focusWarnings 
}) => {
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [submissionData, setSubmissionData] = useState({
    files: null as FileList | null,
    githubLink: '',
    notes: ''
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-gray-50 z-50 overflow-auto">
      {/* Top Bar */}
      <div className="sticky top-0 bg-white border-b border-gray-200 shadow-sm z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-10 h-10 bg-red-100 hover:bg-red-200 rounded-lg flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-red-600" />
              </motion.button>
              <div>
                <h2 className="text-lg font-bold text-[#071952]">Task Working Mode</h2>
                <p className="text-sm text-gray-600">{task.title}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              {/* Timer */}
              <div className="flex items-center space-x-2 bg-[#F1F5F9] px-4 py-2 rounded-lg">
                <Clock className="w-5 h-5 text-[#00C896]" />
                <span className="font-mono font-bold text-[#071952]">{formatTime(timeElapsed)}</span>
              </div>

              {/* Focus Warnings */}
              {focusWarnings > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center space-x-2 bg-red-100 px-4 py-2 rounded-lg"
                >
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <span className="text-sm font-semibold text-red-600">
                    {focusWarnings} Warning{focusWarnings > 1 ? 's' : ''}
                  </span>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Task Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Task Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold font-['Poppins'] text-[#071952] mb-4">
                Task Details
              </h3>
              <p className="text-gray-700 mb-6">{task.description}</p>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-[#071952] mb-2">Deliverables:</h4>
                  <ul className="space-y-2">
                    {task.deliverables.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-gray-700">
                        <span className="text-[#00C896] font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-[#071952] mb-2">Acceptance Criteria:</h4>
                  <ul className="space-y-2">
                    {task.acceptanceCriteria.map((criteria, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-gray-700">
                        <span className="text-[#00C896] font-bold">{index + 1}.</span>
                        <span>{criteria}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Work Area Placeholder */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold font-['Poppins'] text-[#071952] mb-4">
                Work Area
              </h3>
              <div className="bg-gray-100 rounded-lg p-8 text-center">
                <p className="text-gray-600">
                  Use your local development environment to complete this task.
                  When ready, submit your work using the panel on the right.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Submission Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h3 className="text-xl font-bold font-['Poppins'] text-[#071952] mb-6">
                Submit Your Work
              </h3>

              <div className="space-y-6">
                {/* File Upload */}
                <div>
                  <label className="block text-sm font-semibold text-[#071952] mb-2">
                    Upload Files (ZIP/PDF/DOCX)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#00C896] transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <input
                      type="file"
                      multiple
                      accept=".zip,.pdf,.docx"
                      onChange={(e) => setSubmissionData({...submissionData, files: e.target.files})}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <span className="text-sm text-gray-600">Click to upload files</span>
                    </label>
                    {submissionData.files && (
                      <p className="text-xs text-[#00C896] mt-2">
                        {submissionData.files.length} file(s) selected
                      </p>
                    )}
                  </div>
                </div>

                {/* GitHub Link */}
                <div>
                  <label className="block text-sm font-semibold text-[#071952] mb-2 flex items-center">
                    <Github className="w-4 h-4 mr-1" />
                    GitHub Repository Link
                  </label>
                  <input
                    type="url"
                    placeholder="https://github.com/..."
                    value={submissionData.githubLink}
                    onChange={(e) => setSubmissionData({...submissionData, githubLink: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-[#00C896] focus:outline-none transition-colors"
                  />
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-semibold text-[#071952] mb-2">
                    Explain Your Approach
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Describe your implementation, challenges faced, and solutions..."
                    value={submissionData.notes}
                    onChange={(e) => setSubmissionData({...submissionData, notes: e.target.value})}
                    className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-[#00C896] focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onSubmit}
                  className="w-full bg-gradient-to-r from-[#00C896] to-[#00A076] text-white py-3 rounded-lg font-bold hover:shadow-lg transition-shadow"
                >
                  Submit Task for Review
                </motion.button>

                {/* Warning */}
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800">
                  <AlertTriangle className="w-4 h-4 inline mr-1" />
                  Make sure all deliverables are included before submitting.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskWorkingMode;
