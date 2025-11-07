import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  DollarSign,
  CheckCircle,
  Github,
  Linkedin,
  FileText,
  Upload,
  Download,
  ExternalLink,
  Trophy,
  Star,
  TrendingUp
} from 'lucide-react';

interface PortfolioModuleProps {
  completedTasks: number;
  totalEarnings: number;
  certificates: string[];
  onClose: () => void;
}

const PortfolioModule: React.FC<PortfolioModuleProps> = ({
  completedTasks,
  totalEarnings,
  certificates,
  onClose
}) => {
  const [portfolioData, setPortfolioData] = useState({
    githubUrl: '',
    linkedinUrl: '',
    resumeFile: null as File | null
  });

  const handleGeneratePortfolio = () => {
    // Portfolio generation logic
    alert('Digital Portfolio Generated! Check your email for the link.');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="container mx-auto px-6 py-12"
    >
      {/* Header */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="w-24 h-24 bg-gradient-to-br from-[#00C896] to-[#00A076] rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <Trophy className="w-12 h-12 text-white" />
        </motion.div>
        <h1 className="text-4xl font-bold font-['Poppins'] text-[#071952] mb-4">
          Congratulations! 🎉
        </h1>
        <p className="text-lg text-gray-600">
          You've completed all tasks. Here's your achievement summary.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white"
        >
          <CheckCircle className="w-10 h-10 mb-4" />
          <div className="text-4xl font-bold mb-2">{completedTasks}</div>
          <div className="text-blue-100">Tasks Completed</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#00C896] to-[#00A076] rounded-2xl p-6 text-white"
        >
          <DollarSign className="w-10 h-10 mb-4" />
          <div className="text-4xl font-bold mb-2">PKR {totalEarnings.toLocaleString()}</div>
          <div className="text-green-100">Total Earnings</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white"
        >
          <Award className="w-10 h-10 mb-4" />
          <div className="text-4xl font-bold mb-2">{certificates.length}</div>
          <div className="text-purple-100">Certificates Earned</div>
        </motion.div>
      </div>

      {/* Portfolio Setup */}
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <h2 className="text-2xl font-bold font-['Poppins'] text-[#071952] mb-6">
            Create Your Digital Portfolio
          </h2>
          <p className="text-gray-600 mb-8">
            Showcase your achievements and skills to potential employers. Add your professional links and documents.
          </p>

          <div className="space-y-6">
            {/* GitHub */}
            <div>
              <label className="block text-sm font-semibold text-[#071952] mb-2 flex items-center">
                <Github className="w-5 h-5 mr-2" />
                GitHub Profile
              </label>
              <input
                type="url"
                placeholder="https://github.com/username"
                value={portfolioData.githubUrl}
                onChange={(e) => setPortfolioData({...portfolioData, githubUrl: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#00C896] focus:outline-none transition-colors"
              />
            </div>

            {/* LinkedIn */}
            <div>
              <label className="block text-sm font-semibold text-[#071952] mb-2 flex items-center">
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn Profile
              </label>
              <input
                type="url"
                placeholder="https://linkedin.com/in/username"
                value={portfolioData.linkedinUrl}
                onChange={(e) => setPortfolioData({...portfolioData, linkedinUrl: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#00C896] focus:outline-none transition-colors"
              />
            </div>

            {/* Resume Upload */}
            <div>
              <label className="block text-sm font-semibold text-[#071952] mb-2 flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Resume/CV Upload
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#00C896] transition-colors cursor-pointer">
                <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setPortfolioData({...portfolioData, resumeFile: e.target.files?.[0] || null})}
                  className="hidden"
                  id="resume-upload"
                />
                <label htmlFor="resume-upload" className="cursor-pointer">
                  <span className="text-sm text-gray-600">
                    {portfolioData.resumeFile ? portfolioData.resumeFile.name : 'Click to upload your resume (PDF/DOC)'}
                  </span>
                </label>
              </div>
            </div>

            {/* Certificates Display */}
            <div>
              <h3 className="text-sm font-semibold text-[#071952] mb-3 flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Your Certificates
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certificates.map((cert, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-r from-[#F1F5F9] to-white p-4 rounded-lg border-2 border-[#00C896]/20 flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-[#00C896]/10 rounded-lg flex items-center justify-center">
                        <Award className="w-5 h-5 text-[#00C896]" />
                      </div>
                      <span className="font-medium text-[#071952]">{cert}</span>
                    </div>
                    <button className="text-[#00C896] hover:text-[#00A076]">
                      <Download className="w-5 h-5" />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 pt-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-colors"
              >
                Back to Marketplace
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGeneratePortfolio}
                className="flex-1 px-6 py-4 bg-gradient-to-r from-[#00C896] to-[#00A076] text-white rounded-xl font-bold hover:shadow-xl transition-shadow flex items-center justify-center space-x-2"
              >
                <ExternalLink className="w-5 h-5" />
                <span>Generate Digital Portfolio</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Additional Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow"
          >
            <TrendingUp className="w-8 h-8 text-[#00C896] mx-auto mb-3" />
            <div className="font-semibold text-[#071952]">View Analytics</div>
            <div className="text-xs text-gray-600 mt-1">Track your progress</div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow"
          >
            <Star className="w-8 h-8 text-[#00C896] mx-auto mb-3" />
            <div className="font-semibold text-[#071952]">Get Recommendations</div>
            <div className="text-xs text-gray-600 mt-1">Job opportunities</div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow"
          >
            <Briefcase className="w-8 h-8 text-[#00C896] mx-auto mb-3" />
            <div className="font-semibold text-[#071952]">Start New Skill</div>
            <div className="text-xs text-gray-600 mt-1">Learn more, earn more</div>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioModule;
