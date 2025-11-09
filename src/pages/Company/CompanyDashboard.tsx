import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building, Users, Briefcase, DollarSign, Plus, Filter,
  Star, Eye, MessageSquare, Download,
  TrendingUp, Award, UserCheck, FileText, X
} from 'lucide-react';
import CandidateProfileView from '../../components/Company/CandidateProfileView';
import { useAuth } from '../../contexts/AuthContext';

interface Applicant {
  id: string;
  name: string;
  email: string;
  rating: number;
  completedTasks: number;
  certificates: string[];
  portfolioUrl?: string;
  githubUrl?: string;
  cvUrl?: string;
  appliedDate: string;
  status: 'pending' | 'shortlisted' | 'interviewed' | 'hired' | 'rejected';
  coverNote: string;
  interviewAt?: string;
}

const CompanyDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const userKey = (user as any)?.id || (user as any)?.email || 'anon';
  const STORAGE_KEY = `gm_company_registration_${userKey}`;
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;

  const setWithExpiry = (key: string, value: any, ttlMs: number) => {
    const now = new Date().getTime();
    const item = { value, expiry: now + ttlMs };
    try { localStorage.setItem(key, JSON.stringify(item)); } catch {}
  };

  const getWithExpiry = (key: string) => {
    const itemStr = localStorage.getItem(key);
    if (!itemStr) return null;
    try {
      const item = JSON.parse(itemStr);
      if (new Date().getTime() > item.expiry) {
        localStorage.removeItem(key);
        return null;
      }
      return item.value;
    } catch {
      localStorage.removeItem(key);
      return null;
    }
  };
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showJobModal, setShowJobModal] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const [companyName, setCompanyName] = useState<string>('');
  const [settingsForm, setSettingsForm] = useState({
    companyName: '',
    website: '',
    industry: '',
    size: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    city: ''
  });

  useEffect(() => {
    const stored = getWithExpiry(STORAGE_KEY);
    if (stored) {
      setCompanyName(stored.companyName || '');
      setSettingsForm((prev) => ({ ...prev, ...stored }));
    }
  }, [STORAGE_KEY]);

  const handleSettingsChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setSettingsForm(prev => ({ ...prev, [name]: value }));
  };

  const saveSettings = () => {
    setWithExpiry(STORAGE_KEY, settingsForm, sevenDaysMs);
    setCompanyName(settingsForm.companyName || '');
    // lightweight feedback using existing toast system
    setToast({ type: 'success', message: 'Settings saved' });
    setTimeout(() => setToast(null), 2000);
  };

  // Sample data
  const stats = {
    totalApplicants: 45,
    pendingReviews: 12,
    activeJobs: 8,
    paymentBalance: 85000
  };

  const [applicants, setApplicants] = useState<Applicant[]>([
    {
      id: 'APP001',
      name: 'Ahmed Hassan',
      email: 'ahmed@example.com',
      rating: 4.8,
      completedTasks: 15,
      certificates: ['React Fundamentals', 'JavaScript Advanced'],
      portfolioUrl: 'https://ahmed-portfolio.com',
      githubUrl: 'https://github.com/ahmed',
      appliedDate: '2024-11-01',
      status: 'shortlisted',
      coverNote: 'I have 2 years of experience with React and have built several e-commerce projects.'
    },
    {
      id: 'APP002',
      name: 'Sara Ali',
      email: 'sara@example.com',
      rating: 4.5,
      completedTasks: 8,
      certificates: ['Frontend Development', 'UI/UX Design'],
      githubUrl: 'https://github.com/sara',
      appliedDate: '2024-10-28',
      status: 'pending',
      coverNote: 'Fresh graduate with strong foundation in modern web technologies.'
    }
  ]);

  // UI state for actions
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [messageModal, setMessageModal] = useState<{ open: boolean; target?: { id: string; name: string; email: string } }>({ open: false });
  const [interviewModal, setInterviewModal] = useState<{ open: boolean; target?: Applicant }>({ open: false });

  const notify = (message: string) => {
    setToast({ type: 'success', message });
    setTimeout(() => setToast(null), 2500);
  };

  const updateApplicant = (id: string, patch: Partial<Applicant>) => {
    setApplicants((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  };

  const handleShortlist = (id: string) => {
    updateApplicant(id, { status: 'shortlisted' });
    notify('Candidate shortlisted');
  };

  const handleHire = (id: string) => {
    updateApplicant(id, { status: 'hired' });
    notify('Candidate marked as Hired');
  };

  const handleScheduleInterview = (id: string, at: string, notes?: string) => {
    updateApplicant(id, { status: 'interviewed', interviewAt: at });
    notify('Interview scheduled');
  };

  const DashboardTab = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-4 sm:p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Users className="w-8 h-8 text-purple-600" />
            <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">+8 today</span>
          </div>
          <p className="text-2xl font-bold">{stats.totalApplicants}</p>
          <p className="text-gray-600 text-sm">Total Applicants</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-4 sm:p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <FileText className="w-8 h-8 text-yellow-600" />
            <span className="text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded-full">Action needed</span>
          </div>
          <p className="text-2xl font-bold">{stats.pendingReviews}</p>
          <p className="text-gray-600 text-sm">Pending Reviews</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-4 sm:p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <Briefcase className="w-8 h-8 text-blue-600" />
            <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">+2 this week</span>
          </div>
          <p className="text-2xl font-bold">{stats.activeJobs}</p>
          <p className="text-gray-600 text-sm">Active Job Posts</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl p-4 sm:p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-8 h-8 text-green-600" />
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-bold">PKR {stats.paymentBalance.toLocaleString()}</p>
          <p className="text-gray-600 text-sm">Payment Balance</p>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          <button
            onClick={() => setShowJobModal(true)}
            className="flex items-center p-3 sm:p-4 border-2 border-mint-200 rounded-lg hover:border-mint-400 hover:bg-mint-50 transition-colors"
          >
            <Plus className="w-6 h-6 text-mint-600 mr-3" />
            <div className="text-left">
              <p className="font-medium">Post New Job</p>
              <p className="text-sm text-gray-600">Create task or internship</p>
            </div>
          </button>

          <button
            onClick={() => navigate('/company/post-task')}
            className="flex items-center p-3 sm:p-4 border-2 border-purple-200 rounded-lg hover:border-purple-400 hover:bg-purple-50 transition-colors"
          >
            <FileText className="w-6 h-6 text-purple-600 mr-3" />
            <div className="text-left">
              <p className="font-medium">Post New Task</p>
              <p className="text-sm text-gray-600">Students can bid on projects</p>
            </div>
          </button>

          <button
            onClick={() => setActiveTab('applicants')}
            className="flex items-center p-3 sm:p-4 border-2 border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <Users className="w-6 h-6 text-gray-600 mr-3" />
            <div className="text-left">
              <p className="font-medium">Review Applicants</p>
              <p className="text-sm text-gray-600">{stats.pendingReviews} pending reviews</p>
            </div>
          </button>

          <button className="flex items-center p-3 sm:p-4 border-2 border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors">
            <MessageSquare className="w-6 h-6 text-gray-600 mr-3" />
            <div className="text-left">
              <p className="font-medium">Messages</p>
              <p className="text-sm text-gray-600">3 unread messages</p>
            </div>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { icon: UserCheck, text: 'Ahmed Hassan was shortlisted for React Developer position', time: '2 hours ago', color: 'text-green-600' },
            { icon: FileText, text: 'New application received for UI/UX Designer role', time: '5 hours ago', color: 'text-blue-600' },
            { icon: Award, text: 'Your job post "Backend Developer" was approved by admin', time: '1 day ago', color: 'text-mint-600' }
          ].map((activity, index) => (
            <div key={index} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <activity.icon className={`w-5 h-5 ${activity.color} mt-0.5`} />
              <div className="flex-1">
                <p className="text-gray-900">{activity.text}</p>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const MessageModal: React.FC = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={() => setMessageModal({ open: false })}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl max-w-lg w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold">Message {messageModal.target?.name}</h3>
          <button onClick={() => setMessageModal({ open: false })} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
            <input type="email" value={messageModal.target?.email || ''} readOnly className="w-full px-4 py-3 border rounded-lg bg-gray-50" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
            <input type="text" placeholder="Regarding your application" className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
            <textarea rows={4} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500" placeholder="Write your message..." />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => { notify('Message sent'); setMessageModal({ open: false }); }}
              className="px-6 py-3 bg-mint-600 text-white rounded-lg hover:bg-mint-700"
            >
              Send Message
            </button>
            <button onClick={() => setMessageModal({ open: false })} className="px-6 py-3 border rounded-lg hover:bg-gray-50">Cancel</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  const ScheduleInterviewModal: React.FC = () => {
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [notes, setNotes] = useState('');
    const target = interviewModal.target;
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        onClick={() => setInterviewModal({ open: false })}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="bg-white rounded-2xl max-w-lg w-full"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-6 py-4 border-b flex items-center justify-between">
            <h3 className="text-lg font-semibold">Schedule Interview{target ? ` with ${target.name}` : ''}</h3>
            <button onClick={() => setInterviewModal({ open: false })} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
              <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500" placeholder="Optional" />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  if (target && date && time) {
                    handleScheduleInterview(target.id, `${date} ${time}`, notes);
                    setInterviewModal({ open: false });
                  }
                }}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Confirm
              </button>
              <button onClick={() => setInterviewModal({ open: false })} className="px-6 py-3 border rounded-lg hover:bg-gray-50">Cancel</button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  const ApplicantsTab = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <h2 className="text-2xl font-semibold">Applicant Review</h2>
        <div className="flex flex-wrap gap-2">
          <button className="flex items-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </button>
          <button className="flex items-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      <div className="grid gap-6">
        {applicants.map((applicant) => (
          <div key={applicant.id} className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-3 mb-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-mint-500 to-mint-600 rounded-full flex items-center justify-center text-white font-bold">
                  {applicant.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{applicant.name}</h3>
                  <p className="text-gray-600">{applicant.email}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-1 fill-yellow-500" />
                      <span>{applicant.rating}</span>
                    </div>
                    <span>{applicant.completedTasks} tasks completed</span>
                    <span className="text-gray-500">Applied {new Date(applicant.appliedDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <span className={`px-3 py-1 text-sm rounded-full ${
                applicant.status === 'shortlisted' ? 'bg-blue-100 text-blue-600' :
                applicant.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                applicant.status === 'hired' ? 'bg-green-100 text-green-600' :
                'bg-gray-100 text-gray-600'
              }`}>
                {applicant.status}
              </span>
            </div>

            <div className="mb-4">
              <h4 className="font-medium mb-2">Certificates</h4>
              <div className="flex flex-wrap gap-2">
                {applicant.certificates.map((cert) => (
                  <span key={cert} className="px-2 py-1 bg-green-100 text-green-700 text-sm rounded">
                    <Award className="w-3 h-3 inline mr-1" />
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <h4 className="font-medium mb-2">Cover Note</h4>
              <p className="text-gray-700 text-sm line-clamp-3">{applicant.coverNote}</p>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3">
              <button
                onClick={() => {
                  const candidate = {
                    id: applicant.id,
                    name: applicant.name,
                    location: 'Islamabad, Pakistan',
                    bio: applicant.coverNote,
                    email: applicant.email,
                    phone: '+92 ***-*******',
                    skills: ['React', 'TypeScript', 'Tailwind CSS'],
                    rating: applicant.rating,
                    completedTasks: applicant.completedTasks,
                    completedProjects: 5,
                    totalEarned: 45000,
                    certificates: applicant.certificates.map((c, idx) => ({
                      id: `CERT-${idx}`,
                      title: c,
                      issueDate: '2024-10-15',
                      verificationUrl: 'https://gradmint.com/verify/' + encodeURIComponent(c)
                    })),
                    taskProofs: [{
                      id: 'TASK001',
                      title: 'E-commerce Dashboard UI',
                      description: 'Built responsive dashboard',
                      payout: 8000,
                      completionDate: '2024-10-20'
                    }],
                    projects: [{
                      id: 'PROJ001',
                      title: 'Task Management System',
                      description: 'Full-stack app',
                      liveUrl: 'https://demo.com',
                      githubUrl: applicant.githubUrl
                    }],
                    githubUrl: applicant.githubUrl,
                    linkedinUrl: undefined,
                    portfolioUrl: applicant.portfolioUrl,
                    cvUrl: applicant.cvUrl
                  };
                  setSelectedCandidate(candidate);
                }}
                className="w-full sm:w-auto border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
              >
                <Eye className="w-4 h-4 inline mr-2" />
                View Profile
              </button>
              <button
                onClick={() => handleShortlist(applicant.id)}
                className="w-full sm:w-auto bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Shortlist
              </button>
              <button
                onClick={() => setInterviewModal({ open: true, target: applicant })}
                className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Schedule Interview
              </button>
              <button
                onClick={() => setMessageModal({ open: true, target: { id: applicant.id, name: applicant.name, email: applicant.email } })}
                className="w-full sm:w-auto border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50"
              >
                Message
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const JobPostModal = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={() => setShowJobModal(false)}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Post a New Job</h2>
          <button
            onClick={() => setShowJobModal(false)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
            <input
              type="text"
              placeholder="e.g., React Developer Intern"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500">
                <option>Internship</option>
                <option>Part-time</option>
                <option>Task-based</option>
                <option>Full-time</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
              <input
                type="text"
                placeholder="e.g., 3 months"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Salary Range</label>
            <input
              type="text"
              placeholder="e.g., PKR 25,000 - 35,000/month"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              rows={4}
              placeholder="Describe the role, responsibilities, and what you're looking for..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Required Skills</label>
            <input
              type="text"
              placeholder="e.g., React, TypeScript, Git (comma separated)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => setShowJobModal(false)}
              className="flex-1 px-6 py-3 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-colors font-semibold"
            >
              Submit for Approval
            </button>
            <button
              onClick={() => setShowJobModal(false)}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Company Dashboard</h1>
              <p className="text-gray-600 mt-1">Manage your job posts and talent pipeline</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center px-4 py-2 bg-mint-100 text-mint-700 rounded-lg hover:bg-mint-200">
                <Building className="w-4 h-4 mr-2" />
                {companyName || 'Your Company'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="container mx-auto px-4 py-6">
        <div className="overflow-x-auto -mx-4 px-4">
          <div className="flex gap-6 border-b mb-6 min-w-max">
            {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'applicants', label: 'Applicants' },
            { id: 'jobs', label: 'My Posts' },
            { id: 'wallet', label: 'Wallet' },
            { id: 'settings', label: 'Settings' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 px-1 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-mint-600 text-mint-600 font-semibold'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'dashboard' && <DashboardTab />}
            {activeTab === 'applicants' && <ApplicantsTab />}
            {activeTab === 'jobs' && (
              <div className="bg-white rounded-xl shadow-lg p-8 sm:p-12 text-center">
                <Briefcase className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 text-gray-400" />
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Posts Management</h3>
                <p className="text-sm sm:text-base text-gray-600 mb-4">Create and manage your job posts and project tasks</p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  <button
                    onClick={() => setShowJobModal(true)}
                    className="px-5 sm:px-6 py-2.5 sm:py-3 bg-mint-600 text-white rounded-lg hover:bg-mint-700"
                  >
                    Post New Job
                  </button>
                  <button
                    onClick={() => navigate('/company/post-task')}
                    className="px-5 sm:px-6 py-2.5 sm:py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Post New Task
                  </button>
                </div>
              </div>
            )}
            {activeTab === 'wallet' && (
              <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">Wallet</h3>
                    <p className="text-gray-600 text-sm">Manage your company balance and transactions</p>
                  </div>
                  <button onClick={() => navigate('/wallet')} className="px-4 py-2 border rounded-lg hover:bg-gray-50">Open Full Wallet</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg border bg-mint-50">
                    <p className="text-sm text-gray-600">Current Balance</p>
                    <p className="text-2xl font-bold text-mint-700">PKR {stats.paymentBalance.toLocaleString()}</p>
                  </div>
                  <div className="p-4 rounded-lg border">
                    <p className="text-sm text-gray-600">Payout Status</p>
                    <p className="text-gray-900">No pending payouts</p>
                  </div>
                </div>
                <div className="mt-6">
                  <h4 className="font-semibold mb-3">Recent Transactions</h4>
                  <div className="divide-y border rounded-lg">
                    {[
                      { id: 'TX1001', label: 'Task payout', amount: -12000, date: '2024-11-01' },
                      { id: 'TX1002', label: 'Wallet top-up', amount: 50000, date: '2024-10-29' },
                      { id: 'TX1003', label: 'Task payout', amount: -8000, date: '2024-10-25' }
                    ].map(tx => (
                      <div key={tx.id} className="flex items-center justify-between px-4 py-3">
                        <div>
                          <p className="font-medium text-gray-900">{tx.label}</p>
                          <p className="text-sm text-gray-500">{new Date(tx.date).toLocaleDateString()}</p>
                        </div>
                        <span className={`${tx.amount < 0 ? 'text-red-600' : 'text-green-600'} font-semibold`}>
                          {tx.amount < 0 ? '-' : '+'} PKR {Math.abs(tx.amount).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Company Settings</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                    <input name="companyName" value={settingsForm.companyName} onChange={handleSettingsChange} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500" placeholder="Your company name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Contact Email</label>
                    <input name="contactEmail" type="email" value={settingsForm.contactEmail} onChange={handleSettingsChange} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500" placeholder="hr@company.com" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Description</label>
                    <textarea name="industry" rows={4} value={settingsForm.industry} onChange={handleSettingsChange} className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500" placeholder="What does your company do?" />
                  </div>
                </div>
                <div className="flex justify-end gap-3 mt-6">
                  <button className="px-5 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
                  <button onClick={saveSettings} className="px-5 py-2 bg-mint-600 text-white rounded-lg hover:bg-mint-700">Save Changes</button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showJobModal && <JobPostModal />}
        {messageModal.open && <MessageModal />}
        {interviewModal.open && <ScheduleInterviewModal />}
        {selectedCandidate && (
          <CandidateProfileView
            candidate={selectedCandidate}
            onClose={() => setSelectedCandidate(null)}
            onContact={() => {
              setMessageModal({ open: true, target: { id: selectedCandidate.id, name: selectedCandidate.name, email: selectedCandidate.email } });
            }}
            onShortlist={() => {
              handleShortlist(selectedCandidate.id);
              setSelectedCandidate(null);
            }}
            onHire={() => {
              handleHire(selectedCandidate.id);
              setSelectedCandidate(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg shadow-lg ${toast.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CompanyDashboard;
