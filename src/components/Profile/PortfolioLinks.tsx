import React, { useState } from 'react';
import { Linkedin, Globe, ExternalLink, Edit3, Upload, Download, FileText } from 'lucide-react';

interface CVVersion {
  id: string;
  fileName: string;
  uploadDate: string;
  fileUrl: string;
  version: number;
}

interface PortfolioLinksProps {
  linkedinUrl?: string;
  portfolioUrl?: string;
  githubUrl?: string;
  cvVersions: CVVersion[];
  onUpdateLinks: (linkedin?: string, portfolio?: string, github?: string) => void;
  onUploadCV: (file: File) => void;
  onDownloadCV: (cvId: string) => void;
}

const PortfolioLinks: React.FC<PortfolioLinksProps> = ({
  linkedinUrl,
  portfolioUrl,
  githubUrl,
  cvVersions,
  onUpdateLinks,
  onUploadCV,
  onDownloadCV
}) => {
  const [isEditingLinks, setIsEditingLinks] = useState(false);
  const [tempLinkedin, setTempLinkedin] = useState(linkedinUrl || '');
  const [tempPortfolio, setTempPortfolio] = useState(portfolioUrl || '');
  const [tempGithub, setTempGithub] = useState(githubUrl || '');

  const handleSaveLinks = () => {
    onUpdateLinks(tempLinkedin, tempPortfolio, tempGithub);
    setIsEditingLinks(false);
  };

  const latestCV = cvVersions.length > 0 ? cvVersions[0] : null;

  return (
    <div className="space-y-6">
      {/* Portfolio Links Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Portfolio Links</h2>
          {!isEditingLinks && (
            <button
              onClick={() => setIsEditingLinks(true)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Links</span>
            </button>
          )}
        </div>

        {isEditingLinks ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                LinkedIn Profile
              </label>
              <input
                type="url"
                value={tempLinkedin}
                onChange={(e) => setTempLinkedin(e.target.value)}
                placeholder="https://linkedin.com/in/yourprofile"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Personal Portfolio Website
              </label>
              <input
                type="url"
                value={tempPortfolio}
                onChange={(e) => setTempPortfolio(e.target.value)}
                placeholder="https://yourportfolio.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                GitHub URL
              </label>
              <input
                type="url"
                value={tempGithub}
                onChange={(e) => setTempGithub(e.target.value)}
                placeholder="https://github.com/yourusername"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSaveLinks}
                className="px-4 py-2 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-colors"
              >
                Save Changes
              </button>
              <button
                onClick={() => {
                  setIsEditingLinks(false);
                  setTempLinkedin(linkedinUrl || '');
                  setTempPortfolio(portfolioUrl || '');
                  setTempGithub(githubUrl || '');
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 border rounded-lg hover:shadow-md transition-shadow group"
              >
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Linkedin className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">LinkedIn Profile</h3>
                  <p className="text-sm text-gray-600 truncate">{linkedinUrl}</p>
                </div>
                <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-mint-600" />
              </a>
            )}
            {portfolioUrl && (
              <a
                href={portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 border rounded-lg hover:shadow-md transition-shadow group"
              >
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Globe className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Portfolio Website</h3>
                  <p className="text-sm text-gray-600 truncate">{portfolioUrl}</p>
                </div>
                <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-mint-600" />
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 border rounded-lg hover:shadow-md transition-shadow group"
              >
                <div className="p-3 bg-gray-100 rounded-lg">
                  <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">GitHub</h3>
                  <p className="text-sm text-gray-600 truncate">{githubUrl}</p>
                </div>
                <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-mint-600" />
              </a>
            )}
            {!linkedinUrl && !portfolioUrl && (
              <div className="col-span-2 text-center py-8 text-gray-500">
                <p>No portfolio links added yet. Click "Edit Links" to add your profiles.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Resume / CV Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Resume / CV</h2>
          <label className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-colors cursor-pointer">
            <Upload className="w-4 h-4" />
            <span>Upload New Version</span>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onUploadCV(file);
                e.currentTarget.value = '';
              }}
            />
          </label>
        </div>

        {latestCV ? (
          <div>
            {/* Latest CV */}
            <div className="border-2 border-mint-200 rounded-lg p-4 mb-4 bg-mint-50">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-3 bg-mint-600 rounded-lg">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-gray-900 truncate max-w-[240px] sm:max-w-none">{latestCV.fileName}</h3>
                    <p className="text-sm text-gray-600">
                      Version {latestCV.version} • Uploaded {new Date(latestCV.uploadDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onDownloadCV(latestCV.id)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-white border border-mint-600 text-mint-600 rounded-lg hover:bg-mint-50 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
            </div>

            {/* Version History */}
            {cvVersions.length > 1 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Version History</h3>
                <div className="space-y-2">
                  {cvVersions.slice(1).map((cv) => (
                    <div
                      key={cv.id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-3 border rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate max-w-[240px] sm:max-w-none">{cv.fileName}</p>
                          <p className="text-xs text-gray-500">
                            Version {cv.version} • {new Date(cv.uploadDate).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => onDownloadCV(cv.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors self-start sm:self-auto"
                      >
                        <Download className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <FileText className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p className="mb-4">No CV uploaded yet</p>
            <p className="text-sm">Upload your resume to be discoverable by companies</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PortfolioLinks;
