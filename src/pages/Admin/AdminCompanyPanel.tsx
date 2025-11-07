import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building, Users, Briefcase, TrendingUp, CheckCircle, X,
  AlertCircle, FileText, Eye, Shield, BarChart3, Search,
  Filter, Download
} from 'lucide-react';

interface Company {
  id: string;
  name: string;
  email: string;
  industry: string;
  status: 'pending' | 'approved' | 'rejected';
  registrationDate: string;
  documents: string[];
  jobsPosted: number;
  hiresCompleted: number;
}

interface JobPost {
  id: string;
  companyName: string;
  title: string;
  type: string;
  salary: string;
  status: 'pending' | 'approved' | 'rejected';
  postedDate: string;
}

const AdminCompanyPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  // Sample data
  const stats = {
    totalStudents: 5234,
    totalCompanies: 156,
    activeTasks: 320,
    pendingApprovals: 12
  };

  const pendingCompanies: Company[] = [
    {
      id: 'COMP001',
      name: 'TechVision Solutions',
      email: 'admin@techvision.com',
      industry: 'IT & Software',
      status: 'pending',
      registrationDate: '2024-11-01',
      documents: ['Business License', 'Tax Certificate', 'Company Profile'],
      jobsPosted: 0,
      hiresCompleted: 0
    },
    {
      id: 'COMP002',
      name: 'DataMinds AI',
      email: 'hr@dataminds.com',
      industry: 'AI & Machine Learning',
      status: 'pending',
      registrationDate: '2024-10-28',
      documents: ['Business License', 'Tax Certificate'],
      jobsPosted: 0,
      hiresCompleted: 0
    }
  ];

  const pendingJobs: JobPost[] = [
    {
      id: 'JOB001',
      companyName: 'TechVision Solutions',
      title: 'React Developer Intern',
      type: 'Internship',
      salary: 'PKR 25,000 - 35,000/month',
      status: 'pending',
      postedDate: '2024-11-02'
    }
  ];

  const DashboardTab = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg"
        >
          <Users className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-3xl font-bold mb-1">{stats.totalStudents.toLocaleString()}</p>
          <p className="text-blue-100 text-sm">Total Students</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-mint-500 to-mint-600 rounded-xl p-6 text-white shadow-lg"
        >
          <Building className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-3xl font-bold mb-1">{stats.totalCompanies}</p>
          <p className="text-mint-100 text-sm">Verified Companies</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg"
        >
          <Briefcase className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-3xl font-bold mb-1">{stats.activeTasks}</p>
          <p className="text-purple-100 text-sm">Active Jobs</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg"
        >
          <AlertCircle className="w-8 h-8 mb-3 opacity-80" />
          <p className="text-3xl font-bold mb-1">{stats.pendingApprovals}</p>
          <p className="text-orange-100 text-sm">Pending Approvals</p>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Building className="w-5 h-5 text-mint-600" />
            Pending Company Verifications
          </h3>
          <div className="space-y-3">
            {pendingCompanies.slice(0, 3).map((company) => (
              <div key={company.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{company.name}</p>
                  <p className="text-sm text-gray-600">{company.industry}</p>
                </div>
                <button
                  onClick={() => setActiveTab('companies')}
                  className="px-4 py-2 bg-mint-600 text-white rounded-lg hover:bg-mint-700 text-sm"
                >
                  Review
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-600" />
            Pending Job Approvals
          </h3>
          <div className="space-y-3">
            {pendingJobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{job.title}</p>
                  <p className="text-sm text-gray-600">{job.companyName}</p>
                </div>
                <button
                  onClick={() => setActiveTab('jobs')}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                >
                  Review
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Insights */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-purple-600" />
          Monthly Insights
        </h3>
        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
          <div className="text-center">
            <TrendingUp className="w-12 h-12 mx-auto mb-2 text-gray-400" />
            <p className="text-gray-600">Chart visualization coming soon</p>
          </div>
        </div>
      </div>
    </div>
  );

  const CompaniesTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Company Verification</h2>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search companies..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
            />
          </div>
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </button>
        </div>
      </div>

      <div className="grid gap-6">
        {pendingCompanies.map((company) => (
          <div key={company.id} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-mint-500 to-mint-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl">
                  {company.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{company.name}</h3>
                  <p className="text-gray-600">{company.email}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className="text-gray-600">{company.industry}</span>
                    <span className="text-gray-500">Registered: {new Date(company.registrationDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <span className={`px-3 py-1 text-sm rounded-full ${
                company.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                company.status === 'approved' ? 'bg-green-100 text-green-700' :
                'bg-red-100 text-red-700'
              }`}>
                {company.status}
              </span>
            </div>

            <div className="mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">Submitted Documents:</h4>
              <div className="flex flex-wrap gap-2">
                {company.documents.map((doc, index) => (
                  <span key={index} className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm">
                    <FileText className="w-4 h-4" />
                    {doc}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setSelectedCompany(company)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Eye className="w-4 h-4" />
                View Details
              </button>
              <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                Approve
              </button>
              <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const JobsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Job Post Approvals</h2>
        <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          <Download className="w-4 h-4 mr-2" />
          Export
        </button>
      </div>

      <div className="grid gap-6">
        {pendingJobs.map((job) => (
          <div key={job.id} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                <p className="text-gray-600 mb-2">Posted by: {job.companyName}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">{job.type}</span>
                  <span className="text-gray-600">{job.salary}</span>
                  <span className="text-gray-500">Posted: {new Date(job.postedDate).toLocaleDateString()}</span>
                </div>
              </div>
              <span className="px-3 py-1 text-sm bg-yellow-100 text-yellow-700 rounded-full">
                {job.status}
              </span>
            </div>

            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Eye className="w-4 h-4" />
                View Full Details
              </button>
              <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                Approve
              </button>
              <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const CompanyDetailModal = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={() => setSelectedCompany(null)}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Company Verification Details</h2>
          <button
            onClick={() => setSelectedCompany(null)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {selectedCompany && (
          <div className="p-6 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 bg-gradient-to-br from-mint-500 to-mint-600 rounded-xl flex items-center justify-center text-white font-bold text-3xl">
                {selectedCompany.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{selectedCompany.name}</h3>
                <p className="text-gray-600 mb-2">{selectedCompany.email}</p>
                <p className="text-gray-600">{selectedCompany.industry}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Registration Date</p>
                <p className="font-semibold text-gray-900">
                  {new Date(selectedCompany.registrationDate).toLocaleDateString()}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Status</p>
                <p className="font-semibold text-gray-900 capitalize">{selectedCompany.status}</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Submitted Documents</h4>
              <div className="space-y-2">
                {selectedCompany.documents.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <span className="font-medium text-gray-900">{doc}</span>
                    </div>
                    <button className="text-mint-600 hover:text-mint-700 text-sm font-medium">
                      View Document
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Approve Company
              </button>
              <button className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center justify-center gap-2">
                <X className="w-5 h-5" />
                Reject
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-navy-900 to-navy-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Shield className="w-8 h-8 text-mint-400" />
                <h1 className="text-3xl font-bold">Admin Control Panel</h1>
              </div>
              <p className="text-gray-300">Manage companies, users, and platform operations</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex gap-8">
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'companies', label: 'Verify Companies' },
              { id: 'jobs', label: 'Approve Jobs' },
              { id: 'users', label: 'Manage Users' },
              { id: 'disputes', label: 'Dispute Center' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-mint-600 text-mint-600 font-semibold'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'dashboard' && <DashboardTab />}
            {activeTab === 'companies' && <CompaniesTab />}
            {activeTab === 'jobs' && <JobsTab />}
            {(activeTab === 'users' || activeTab === 'disputes') && (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Coming Soon</h3>
                <p className="text-gray-600">This feature is under development</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {selectedCompany && <CompanyDetailModal />}
      </AnimatePresence>
    </div>
  );
};

export default AdminCompanyPanel;
