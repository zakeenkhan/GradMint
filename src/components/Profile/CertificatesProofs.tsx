import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle, ExternalLink, Eye, Lock, Unlock, Plus, FileText, DollarSign, Star, Trash2 } from 'lucide-react';

interface Certificate {
  id: string;
  courseTitle: string;
  issueDate: string;
  verificationHash: string;
  verificationUrl: string;
  isPublic: boolean;
}

interface TaskProof {
  id: string;
  taskTitle: string;
  description: string;
  payout: number;
  completionDate: string;
  reviewStatus: 'approved' | 'pending' | 'revision';
  submissionUrl?: string;
  reviewerNotes?: string;
  userNotes?: string;
  isPublic: boolean;
}

interface Project {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  liveUrl?: string;
  githubUrl?: string;
  completionDate: string;
  isPublic: boolean;
}

interface CertificatesProofsProps {
  certificates: Certificate[];
  taskProofs: TaskProof[];
  projects: Project[];
  onToggleVisibility: (type: 'certificate' | 'task' | 'project', id: string) => void;
  onAddProof: (type: 'certificate' | 'task' | 'project') => void;
  onUpdateNotes: (taskId: string, notes: string) => void;
  onDelete: (type: 'certificate' | 'task' | 'project', id: string) => void;
}

const CertificatesProofs: React.FC<CertificatesProofsProps> = ({
  certificates,
  taskProofs,
  projects,
  onToggleVisibility,
  onAddProof,
  onUpdateNotes,
  onDelete
}) => {
  const [activeSection, setActiveSection] = useState<'certificates' | 'tasks' | 'projects'>('certificates');
  const [editingNotes, setEditingNotes] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'revision': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Certificates & Proofs</h2>
        <button
          onClick={() => onAddProof(activeSection === 'certificates' ? 'certificate' : activeSection === 'tasks' ? 'task' : 'project')}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Proof</span>
        </button>
      </div>

      {/* Section Tabs */}
      <div className="flex gap-4 overflow-x-auto whitespace-nowrap border-b mb-6">
        <button
          onClick={() => setActiveSection('certificates')}
          className={`pb-3 px-2 border-b-2 transition-colors shrink-0 ${
            activeSection === 'certificates'
              ? 'border-mint-600 text-mint-600 font-semibold'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          Certificates ({certificates.length})
        </button>
        <button
          onClick={() => setActiveSection('tasks')}
          className={`pb-3 px-2 border-b-2 transition-colors shrink-0 ${
            activeSection === 'tasks'
              ? 'border-mint-600 text-mint-600 font-semibold'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          Completed Tasks ({taskProofs.length})
        </button>
        <button
          onClick={() => setActiveSection('projects')}
          className={`pb-3 px-2 border-b-2 transition-colors shrink-0 ${
            activeSection === 'projects'
              ? 'border-mint-600 text-mint-600 font-semibold'
              : 'border-transparent text-gray-600 hover:text-gray-800'
          }`}
        >
          Projects ({projects.length})
        </button>
      </div>

      {/* Certificates Section */}
      {activeSection === 'certificates' && (
        <div className="space-y-4">
          {certificates.map((cert) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-5 h-5 text-mint-600" />
                    <h3 className="font-semibold text-gray-900">{cert.courseTitle}</h3>
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Issued: {new Date(cert.issueDate).toLocaleDateString()}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="text-xs text-gray-500 font-mono">Hash: {cert.verificationHash}</span>
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-mint-600 hover:text-mint-700"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Verify</span>
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-1 self-start sm:self-auto mt-2 sm:mt-0 shrink-0">
                  <button
                    onClick={() => onToggleVisibility('certificate', cert.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title={cert.isPublic ? 'Make Private' : 'Make Public'}
                  >
                    {cert.isPublic ? (
                      <Unlock className="w-5 h-5 text-green-600" />
                    ) : (
                      <Lock className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                  <button
                    onClick={() => onDelete('certificate', cert.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-5 h-5 text-red-600" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
          {certificates.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <Award className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>No certificates yet. Complete courses to earn certificates!</p>
            </div>
          )}
        </div>
      )}

      {/* Task Proofs Section */}
      {activeSection === 'tasks' && (
        <div className="space-y-4">
          {taskProofs.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold text-gray-900">{task.taskTitle}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(task.reviewStatus)}`}>
                      {task.reviewStatus}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    <div className="flex items-center gap-1 text-green-600">
                      <DollarSign className="w-4 h-4" />
                      <span className="font-semibold">PKR {task.payout.toLocaleString()}</span>
                    </div>
                    <span className="text-gray-500">Completed: {new Date(task.completionDate).toLocaleDateString()}</span>
                    {task.submissionUrl && (
                      <a
                        href={task.submissionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-mint-600 hover:text-mint-700"
                      >
                        <Eye className="w-3 h-3" />
                        <span>View Submission</span>
                      </a>
                    )}
                  </div>
                  {task.reviewerNotes && (
                    <div className="mt-2 p-2 bg-blue-50 rounded text-sm text-blue-900">
                      <strong>Reviewer:</strong> {task.reviewerNotes}
                    </div>
                  )}
                  {editingNotes === task.id ? (
                    <div className="mt-2">
                      <textarea
                        defaultValue={task.userNotes || ''}
                        placeholder="Add your notes (e.g., 'I coded the login feature')"
                        className="w-full p-2 border rounded-lg text-sm"
                        rows={2}
                        onBlur={(e) => {
                          onUpdateNotes(task.id, e.target.value);
                          setEditingNotes(null);
                        }}
                        autoFocus
                      />
                    </div>
                  ) : (
                    <div className="mt-2">
                      {task.userNotes ? (
                        <p className="text-sm text-gray-700 italic">"{task.userNotes}"</p>
                      ) : (
                        <button
                          onClick={() => setEditingNotes(task.id)}
                          className="text-sm text-mint-600 hover:text-mint-700"
                        >
                          + Add notes about your contribution
                        </button>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onToggleVisibility('task', task.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title={task.isPublic ? 'Make Private' : 'Make Public'}
                  >
                    {task.isPublic ? (
                      <Unlock className="w-5 h-5 text-green-600" />
                    ) : (
                      <Lock className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                  <button
                    onClick={() => onDelete('task', task.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-5 h-5 text-red-600" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
          {taskProofs.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <FileText className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>No completed tasks yet. Start working on tasks to build your portfolio!</p>
            </div>
          )}
        </div>
      )}

      {/* Projects Section */}
      {activeSection === 'projects' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.slice(0, 5).map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              {project.thumbnail && (
                <img src={project.thumbnail} alt={project.title} className="w-full h-40 object-cover" />
              )}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{project.title}</h3>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onToggleVisibility('project', project.id)}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                    >
                      {project.isPublic ? (
                        <Unlock className="w-4 h-4 text-green-600" />
                      ) : (
                        <Lock className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                    <button
                      onClick={() => onDelete('project', project.id)}
                      className="p-1 hover:bg-red-50 rounded transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-3">{project.description}</p>
                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-mint-600 hover:text-mint-700"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-800"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                      </svg>
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
          {projects.length === 0 && (
            <div className="col-span-2 text-center py-12 text-gray-500">
              <Star className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p>No projects yet. Start building to showcase your work!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CertificatesProofs;
