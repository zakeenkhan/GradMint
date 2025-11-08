import React from 'react';
import { motion } from 'framer-motion';
import { 
  X, ArrowLeft, MapPin, Mail, Phone, Award, Star, ExternalLink, Github, 
  Linkedin, FileText, DollarSign, CheckCircle, Download, Eye 
} from 'lucide-react';

interface CandidateData {
  id: string;
  name: string;
  location: string;
  bio: string;
  email: string;
  phone: string;
  avatar?: string;
  skills: string[];
  rating: number;
  completedTasks: number;
  completedProjects: number;
  totalEarned: number;
  certificates: Array<{
    id: string;
    title: string;
    issueDate: string;
    verificationUrl: string;
  }>;
  taskProofs: Array<{
    id: string;
    title: string;
    description: string;
    payout: number;
    completionDate: string;
  }>;
  projects: Array<{
    id: string;
    title: string;
    description: string;
    liveUrl?: string;
    githubUrl?: string;
  }>;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  cvUrl?: string;
}

interface CandidateProfileViewProps {
  candidate: CandidateData;
  onClose: () => void;
  onContact?: () => void;
  onShortlist?: () => void;
  onHire?: () => void;
}

const CandidateProfileView: React.FC<CandidateProfileViewProps> = ({
  candidate,
  onClose,
  onContact,
  onShortlist,
  onHire
}) => {
  const isGMCertified = candidate.completedTasks >= 20 && candidate.completedProjects >= 5;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        className="bg-white rounded-2xl max-w-5xl w-full my-8 mx-auto max-h-[90vh] overflow-y-auto overflow-x-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative h-32 bg-gradient-to-r from-mint-500 to-mint-600 rounded-t-2xl">
          <button
            onClick={onClose}
            className="absolute top-4 left-4 p-2 bg-white/20 hover:bg-white/30 rounded-lg text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-lg text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 sm:px-8 pb-8">
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row items-start md:items-end mt-0 md:-mt-16 mb-6">
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white bg-gray-200 overflow-hidden relative z-10 mx-auto md:mx-0">
              {candidate.avatar ? (
                <img src={candidate.avatar} alt={candidate.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-gray-400">
                  {candidate.name.charAt(0)}
                </div>
              )}
            </div>

            <div className="flex-1 md:ml-6 mt-4 md:mt-0">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 break-words">{candidate.name}</h1>
                    {isGMCertified && (
                      <span className="px-3 py-1 bg-gradient-to-r from-mint-500 to-mint-600 text-white text-sm font-semibold rounded-full flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        GM Certified
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{candidate.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="font-semibold">{candidate.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">
            {onContact && (
              <button
                onClick={onContact}
                className="flex items-center gap-2 px-6 py-3 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-colors font-semibold"
              >
                <Mail className="w-5 h-5" />
                Contact Candidate
              </button>
            )}
            {onShortlist && (
              <button
                onClick={onShortlist}
                className="flex items-center gap-2 px-6 py-3 border-2 border-mint-600 text-mint-600 rounded-lg hover:bg-mint-50 transition-colors font-semibold"
              >
                <Star className="w-5 h-5" />
                Shortlist
              </button>
            )}
            {onHire && (
              <button
                onClick={onHire}
                className="flex items-center gap-2 px-6 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors font-semibold"
              >
                <CheckCircle className="w-5 h-5" />
                Hire
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Main Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Bio */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">About</h3>
                <p className="text-gray-700">{candidate.bio}</p>
              </div>

              {/* Skills */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {candidate.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-mint-100 text-mint-700 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certificates */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Certificates ({candidate.certificates.length})</h3>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {candidate.certificates.map((cert) => (
                    <div key={cert.id} className="border rounded-lg p-3 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between gap-2 min-w-0">
                        <div className="flex items-center gap-2 min-w-0">
                          <Award className="w-4 h-4 text-mint-600" />
                          <div className="min-w-0">
                            <h4 className="font-semibold text-gray-900 text-sm break-words">{cert.title}</h4>
                            <p className="text-xs text-gray-600 truncate">{new Date(cert.issueDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs text-mint-600 hover:text-mint-700 flex-shrink-0"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Verify
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Completed Tasks */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Completed Tasks ({candidate.taskProofs.length})</h3>
                <div className="grid grid-cols-2 gap-3">
                  {candidate.taskProofs.slice(0, 6).map((task) => (
                    <div key={task.id} className="border rounded-lg p-3">
                      <h4 className="font-semibold text-gray-900 text-sm">{task.title}</h4>
                      <p className="text-xs text-gray-600 mt-1 line-clamp-2">{task.description}</p>
                      <div className="flex items-center justify-between mt-2 text-xs">
                        <span className="flex items-center gap-1 text-green-600 font-semibold">
                          <DollarSign className="w-3 h-3" />
                          {task.payout.toLocaleString()}
                        </span>
                        <span className="text-gray-500">
                          {new Date(task.completionDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Projects ({candidate.projects.length})</h3>
                <div className="grid grid-cols-2 md:grid-cols-2 gap-3">
                  {candidate.projects.map((project) => (
                    <div key={project.id} className="border rounded-lg p-3 hover:shadow-md transition-shadow">
                      <h4 className="font-semibold text-gray-900 mb-1 text-sm">{project.title}</h4>
                      <p className="text-xs text-gray-600 mb-2 line-clamp-2">{project.description}</p>
                      <div className="flex items-center gap-2">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-xs text-mint-600 hover:text-mint-700"
                          >
                            <Eye className="w-3 h-3" />
                            Live
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-xs text-gray-600 hover:text-gray-800"
                          >
                            <Github className="w-4 h-4" />
                            Code
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Stats & Links */}
            <div className="space-y-6">
              {/* Stats */}
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4">Statistics</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Completed Tasks</span>
                    <span className="font-semibold text-gray-900">{candidate.completedTasks}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Projects</span>
                    <span className="font-semibold text-gray-900">{candidate.completedProjects}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total Earned</span>
                    <span className="font-semibold text-green-600">PKR {candidate.totalEarned.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Rating</span>
                    <span className="font-semibold text-yellow-600 flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-500" />
                      {candidate.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Links */}
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4">Links & Resources</h3>
                <div className="space-y-3">
                  {candidate.githubUrl && (
                    <a
                      href={candidate.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
                    >
                      <Github className="w-5 h-5 text-gray-700" />
                      <span className="text-sm font-medium text-gray-900">GitHub Profile</span>
                      <ExternalLink className="w-4 h-4 ml-auto text-gray-400" />
                    </a>
                  )}
                  {candidate.linkedinUrl && (
                    <a
                      href={candidate.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
                    >
                      <Linkedin className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-medium text-gray-900">LinkedIn</span>
                      <ExternalLink className="w-4 h-4 ml-auto text-gray-400" />
                    </a>
                  )}
                  {candidate.portfolioUrl && (
                    <a
                      href={candidate.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
                    >
                      <ExternalLink className="w-5 h-5 text-purple-600" />
                      <span className="text-sm font-medium text-gray-900">Portfolio</span>
                      <ExternalLink className="w-4 h-4 ml-auto text-gray-400" />
                    </a>
                  )}
                  {candidate.cvUrl && (
                    <a
                      href={candidate.cvUrl}
                      download
                      className="flex items-center gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
                    >
                      <FileText className="w-5 h-5 text-mint-600" />
                      <span className="text-sm font-medium text-gray-900">Download CV</span>
                      <Download className="w-4 h-4 ml-auto text-gray-400" />
                    </a>
                  )}
                </div>
              </div>

              {/* Contact Info (Hidden for privacy) */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                <h3 className="font-semibold text-blue-900 mb-2">Contact Information</h3>
                <p className="text-sm text-blue-800 mb-3">
                  Contact details are protected. Use the "Contact Candidate" button to send a message through our secure platform.
                </p>
                <div className="space-y-2 text-sm text-blue-700">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>Email: Protected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>Phone: Protected</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CandidateProfileView;
