import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Upload, 
  Github, 
  FileText, 
  Link, 
  CheckCircle, 
  AlertCircle,
  Paperclip,
  Trash2,
  ExternalLink
} from 'lucide-react';

interface Task {
  id: number;
  title: string;
  deliverables: string[];
  acceptanceCriteria: string[];
  isProject: boolean;
  multiStepDeliverables?: string[];
}

interface SubmissionData {
  files: File[];
  githubUrl: string;
  liveUrl: string;
  notes: string;
  deliverableChecklist: Record<string, boolean>;
}

interface SubmissionPanelProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
  onSubmit: (submission: SubmissionData) => void;
}

const SubmissionPanel: React.FC<SubmissionPanelProps> = ({
  isOpen,
  onClose,
  task,
  onSubmit
}) => {
  const [submissionData, setSubmissionData] = useState<SubmissionData>({
    files: [],
    githubUrl: '',
    liveUrl: '',
    notes: '',
    deliverableChecklist: {}
  });
  
  const [dragActive, setDragActive] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const deliverables = task?.isProject && task.multiStepDeliverables 
    ? task.multiStepDeliverables 
    : task?.deliverables || [];

  // Initialize checklist when task changes
  React.useEffect(() => {
    if (task) {
      const checklist: Record<string, boolean> = {};
      deliverables.forEach((_, index) => {
        checklist[index.toString()] = false;
      });
      setSubmissionData(prev => ({ ...prev, deliverableChecklist: checklist }));
    }
  }, [task, deliverables]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files);
      setSubmissionData(prev => ({
        ...prev,
        files: [...prev.files, ...newFiles]
      }));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setSubmissionData(prev => ({
        ...prev,
        files: [...prev.files, ...newFiles]
      }));
    }
  };

  const removeFile = (index: number) => {
    setSubmissionData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }));
  };

  const toggleDeliverable = (index: string) => {
    setSubmissionData(prev => ({
      ...prev,
      deliverableChecklist: {
        ...prev.deliverableChecklist,
        [index]: !prev.deliverableChecklist[index]
      }
    }));
  };

  const getFileIcon = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'pdf':
        return '📄';
      case 'doc':
      case 'docx':
        return '📝';
      case 'zip':
      case 'rar':
        return '🗜️';
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return '🖼️';
      case 'js':
      case 'ts':
      case 'jsx':
      case 'tsx':
        return '📜';
      default:
        return '📎';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const isValidSubmission = () => {
    const hasRequiredFiles = submissionData.files.length > 0 || submissionData.githubUrl;
    const allDeliverablesChecked = Object.values(submissionData.deliverableChecklist).every(checked => checked);
    return hasRequiredFiles && allDeliverablesChecked;
  };

  const handleSubmit = async () => {
    if (!isValidSubmission()) return;
    
    setIsSubmitting(true);
    
    // Simulate submission delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onSubmit(submissionData);
    setIsSubmitting(false);
    
    // Reset form
    setSubmissionData({
      files: [],
      githubUrl: '',
      liveUrl: '',
      notes: '',
      deliverableChecklist: {}
    });
  };

  if (!task) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Submit Task</h2>
                  <p className="text-gray-600 mt-1">{task.title}</p>
                </div>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 p-2"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
              <div className="space-y-8">
                
                {/* Deliverables Checklist */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Deliverables Checklist</h3>
                  <div className="space-y-3">
                    {deliverables.map((deliverable, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <button
                          onClick={() => toggleDeliverable(index.toString())}
                          className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                            submissionData.deliverableChecklist[index.toString()]
                              ? 'bg-green-500 border-green-500 text-white'
                              : 'border-gray-300 hover:border-green-400'
                          }`}
                        >
                          {submissionData.deliverableChecklist[index.toString()] && (
                            <CheckCircle className="w-3 h-3" />
                          )}
                        </button>
                        <span className={`text-sm ${
                          submissionData.deliverableChecklist[index.toString()]
                            ? 'text-gray-900 line-through'
                            : 'text-gray-700'
                        }`}>
                          {deliverable}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* File Upload */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Files</h3>
                  
                  {/* Drop Zone */}
                  <div
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                      dragActive 
                        ? 'border-mint-500 bg-mint-50' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">
                      Drag and drop files here, or{' '}
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="text-mint-600 hover:text-mint-700 font-medium"
                      >
                        browse
                      </button>
                    </p>
                    <p className="text-sm text-gray-500">
                      Supports: ZIP, PDF, DOC, images, and code files
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      onChange={handleFileSelect}
                      className="hidden"
                      accept=".zip,.pdf,.doc,.docx,.jpg,.jpeg,.png,.gif,.js,.ts,.jsx,.tsx,.html,.css,.py,.java,.cpp,.c"
                    />
                  </div>

                  {/* Uploaded Files */}
                  {submissionData.files.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <h4 className="font-medium text-gray-900">Uploaded Files</h4>
                      {submissionData.files.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <span className="text-lg">{getFileIcon(file.name)}</span>
                            <div>
                              <div className="font-medium text-gray-900">{file.name}</div>
                              <div className="text-sm text-gray-500">{formatFileSize(file.size)}</div>
                            </div>
                          </div>
                          <button
                            onClick={() => removeFile(index)}
                            className="text-red-500 hover:text-red-700 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* GitHub Repository */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">GitHub Repository</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Repository URL
                      </label>
                      <div className="relative">
                        <Github className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="url"
                          value={submissionData.githubUrl}
                          onChange={(e) => setSubmissionData(prev => ({ ...prev, githubUrl: e.target.value }))}
                          placeholder="https://github.com/username/repository"
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-mint-500 focus:border-mint-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Live Demo URL (Optional)
                      </label>
                      <div className="relative">
                        <ExternalLink className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="url"
                          value={submissionData.liveUrl}
                          onChange={(e) => setSubmissionData(prev => ({ ...prev, liveUrl: e.target.value }))}
                          placeholder="https://your-demo.netlify.app"
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-mint-500 focus:border-mint-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Notes</h3>
                  <textarea
                    value={submissionData.notes}
                    onChange={(e) => setSubmissionData(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Add any additional information, challenges faced, or special instructions for the reviewer..."
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-mint-500 focus:border-mint-500 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  {!isValidSubmission() && (
                    <div className="flex items-center space-x-2 text-red-600">
                      <AlertCircle className="w-4 h-4" />
                      <span>Please complete all deliverables and upload files or provide GitHub URL</span>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center space-x-3">
                  <button
                    onClick={onClose}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <motion.button
                    onClick={handleSubmit}
                    disabled={!isValidSubmission() || isSubmitting}
                    className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                      isValidSubmission() && !isSubmitting
                        ? 'bg-mint-500 hover:bg-mint-600 text-white'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    whileHover={isValidSubmission() ? { scale: 1.02 } : {}}
                    whileTap={isValidSubmission() ? { scale: 0.98 } : {}}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Submitting...</span>
                      </div>
                    ) : (
                      'Submit Task'
                    )}
                  </motion.button>
                </div>
              </div>
              
              {isValidSubmission() && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center space-x-2 text-green-800">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">Ready to submit!</span>
                  </div>
                  <p className="text-sm text-green-700 mt-1">
                    Your submission will be reviewed within 24-48 hours. You'll receive notifications about the review status.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SubmissionPanel;
