import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Download,
  Share2,
  CheckCircle,
  Shield,
  Copy,
  Linkedin,
  Twitter,
  Facebook,
  Mail,
  Eye,
  Search,
  Verified,
  AlertCircle,
  Clock,
  RefreshCw
} from 'lucide-react';
import { Trash2 } from 'lucide-react';
import BackButton from '../../components/BackButton';
import { useAuth } from '../../contexts/AuthContext';

interface Certificate {
  id: string;
  title: string;
  course: string;
  issueDate: string;
  verificationId: string;
  status: 'verified' | 'pending' | 'revoked';
  grade?: string;
  instructor: string;
  skills: string[];
  credentialUrl: string;
  blockchainHash?: string;
  shareCount: number;
  viewCount: number;
  isPublic: boolean;
}

interface VerificationResult {
  valid: boolean;
  certificate?: Certificate;
  issuer: string;
  issueDate: string;
  verificationDate: string;
  blockchainVerified: boolean;
  error?: string;
}

const CertificateSystem: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('my-certificates');
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [verificationId, setVerificationId] = useState('');
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Load certificates from localStorage
  const loadCertificatesFromStorage = (): Certificate[] => {
    const storedCerts = localStorage.getItem('certificates');
    if (!storedCerts) return [];
    
    const certs = JSON.parse(storedCerts);
    return certs.map((cert: any) => ({
      id: `CERT-${cert.id}`,
      title: `${cert.courseName} Certificate`,
      course: cert.courseName,
      issueDate: cert.completedDate,
      verificationId: `GM-${cert.courseId}-${cert.id}`,
      status: 'verified' as const,
      grade: 'A',
      instructor: cert.instructor,
      skills: ['Completed', 'Certified'],
      credentialUrl: `https://gradmint.pk/verify/GM-${cert.courseId}-${cert.id}`,
      shareCount: 0,
      viewCount: 0,
      isPublic: true
    }));
  };

  const [certificates, setCertificates] = useState<Certificate[]>(loadCertificatesFromStorage());

  // Download certificate as image
  const handleDownloadCertificate = (certificate: Certificate) => {
    // Create a canvas to generate certificate
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#10b981');
      gradient.addColorStop(1, '#3b82f6');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Border
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 10;
      ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);
      
      // Title
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 60px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Certificate of Completion', canvas.width / 2, 150);
      
      // Course name
      ctx.font = 'bold 40px Arial';
      ctx.fillText(certificate.course, canvas.width / 2, 300);
      
      // Student name
      ctx.font = '30px Arial';
      ctx.fillText(`Awarded to: ${user?.name || 'Student'}`, canvas.width / 2, 400);
      
      // Instructor
      ctx.font = '25px Arial';
      ctx.fillText(`Instructor: ${certificate.instructor}`, canvas.width / 2, 500);
      
      // Date
      ctx.fillText(`Date: ${certificate.issueDate}`, canvas.width / 2, 550);
      
      // Verification ID
      ctx.font = '20px Arial';
      ctx.fillText(`Verification ID: ${certificate.verificationId}`, canvas.width / 2, 650);
      
      // GradMint logo text
      ctx.font = 'bold 30px Arial';
      ctx.fillText('GradMint', canvas.width / 2, 720);
      
      // Convert to download
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `${certificate.course.replace(/\s+/g, '_')}_Certificate.png`;
          link.click();
          URL.revokeObjectURL(url);
        }
      });
    }
  };


  const handleVerification = async () => {
    if (!verificationId.trim()) return;
    
    setIsVerifying(true);
    
    // Simulate API call
    setTimeout(() => {
      const cert = certificates.find(c => c.verificationId === verificationId);
      
      if (cert) {
        setVerificationResult({
          valid: true,
          certificate: cert,
          issuer: 'GradMint Education Platform',
          issueDate: cert.issueDate,
          verificationDate: new Date().toISOString().split('T')[0],
          blockchainVerified: !!cert.blockchainHash
        });
      } else {
        setVerificationResult({
          valid: false,
          issuer: '',
          issueDate: '',
          verificationDate: '',
          blockchainVerified: false,
          error: 'Certificate not found or invalid verification ID'
        });
      }
      
      setIsVerifying(false);
    }, 2000);
  };

  const handleShare = (platform: string) => {
    const cert = selectedCertificate;
    if (!cert) return;

    const shareText = `I've earned a certificate in ${cert.title} from GradMint! 🎓`;
    const shareUrl = cert.credentialUrl;

    switch (platform) {
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareText)}`);
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`);
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`);
        break;
      case 'email':
        window.open(`mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(`Check out my certificate: ${shareUrl}`)}`);
        break;
      case 'copy':
        navigator.clipboard.writeText(shareUrl);
        break;
    }
    
    setShowShareModal(false);
  };

  const downloadCertificate = (certificate: Certificate) => {
    handleDownloadCertificate(certificate);
  };

  const handleDeleteCertificate = (certificate: Certificate) => {
    const confirmDelete = window.confirm('Delete this certificate? This action cannot be undone.');
    if (!confirmDelete) return;

    setCertificates(prev => prev.filter(c => c.id !== certificate.id));

    const stored = localStorage.getItem('certificates');
    if (stored) {
      try {
        const arr = JSON.parse(stored);
        const originalId = certificate.id.replace(/^CERT-/, '');
        const updated = arr.filter((c: any) => String(c.id) !== String(originalId));
        localStorage.setItem('certificates', JSON.stringify(updated));
      } catch {}
    }
  };

  const MyCertificatesTab = () => {
    const displayCertificates = certificates.length > 0 ? certificates : [];
    
    return (
    <div className="space-y-6">
      {/* Empty State */}
      {displayCertificates.length === 0 && (
        <div className="text-center py-12">
          <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No Certificates Yet</h3>
          <p className="text-gray-500">Complete courses to earn certificates!</p>
        </div>
      )}
      
      {displayCertificates.length > 0 && (
        <>
      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search certificates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="block w-full md:w-56 max-w-full min-w-0 px-3 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="course">By Course</option>
          <option value="grade">By Grade</option>
        </select>
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((certificate) => (
          <motion.div
            key={certificate.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
          >
            {/* Certificate Header */}
            <div className="bg-gradient-to-r from-mint-600 to-mint-700 p-6 text-white relative">
              <div className="absolute top-4 right-4">
                {certificate.status === 'verified' && (
                  <div className="flex items-center">
                    <Verified className="w-5 h-5 text-white" />
                  </div>
                )}
                {certificate.status === 'pending' && (
                  <Clock className="w-5 h-5 text-yellow-300" />
                )}
              </div>
              <Award className="w-12 h-12 mb-4" />
              <h3 className="text-xl font-bold mb-2">{certificate.title}</h3>
              <p className="text-mint-100 text-sm">{certificate.course}</p>
            </div>

            {/* Certificate Body */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600">Issued</p>
                  <p className="font-semibold">{new Date(certificate.issueDate).toLocaleDateString()}</p>
                </div>
                {certificate.grade && (
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Grade</p>
                    <p className="font-semibold text-mint-600">{certificate.grade}</p>
                  </div>
                )}
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Skills Validated</p>
                <div className="flex flex-wrap gap-1">
                  {certificate.skills.slice(0, 3).map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-mint-100 text-mint-700 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                  {certificate.skills.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                      +{certificate.skills.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <span className="flex items-center">
                  <Eye className="w-4 h-4 mr-1" />
                  {certificate.viewCount} views
                </span>
                <span className="flex items-center">
                  <Share2 className="w-4 h-4 mr-1" />
                  {certificate.shareCount} shares
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => downloadCertificate(certificate)}
                  className="flex-1 bg-mint-600 text-white py-2 rounded-lg hover:bg-mint-700 flex items-center justify-center text-sm"
                >
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </button>
                <button
                  onClick={() => {
                    setSelectedCertificate(certificate);
                    setShowShareModal(true);
                  }}
                  className="flex-1 border border-mint-600 text-mint-600 py-2 rounded-lg hover:bg-mint-50 flex items-center justify-center text-sm"
                >
                  <Share2 className="w-4 h-4 mr-1" />
                  Share
                </button>
                <button
                  onClick={() => handleDeleteCertificate(certificate)}
                  className="flex-1 border border-red-200 text-red-600 py-2 rounded-lg hover:bg-red-50 flex items-center justify-center text-sm"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </button>
              </div>

              {/* Verification ID */}
              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">Verification ID</p>
                <div className="flex items-center justify-between">
                  <code className="text-xs font-mono text-gray-800">{certificate.verificationId}</code>
                  <button
                    onClick={() => navigator.clipboard.writeText(certificate.verificationId)}
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    <Copy className="w-3 h-3 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {certificates.length === 0 && (
        <div className="text-center py-12">
          <Award className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">No Certificates Yet</h3>
          <p className="text-gray-500 mb-4">Complete courses to earn your first certificate</p>
          <button
            onClick={() => window.location.href = '/courses'}
            className="bg-mint-600 text-white px-6 py-2 rounded-lg hover:bg-mint-700"
          >
            Browse Courses
          </button>
        </div>
      )}
      </>
      )}
    </div>
    );
  };

  const VerificationTab = () => (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <Shield className="w-16 h-16 text-mint-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Certificate Verification</h2>
        <p className="text-gray-600">
          Verify the authenticity of any GradMint certificate using the verification ID
        </p>
      </div>

      {/* Verification Form */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Certificate Verification ID
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={verificationId}
              onChange={(e) => setVerificationId(e.target.value)}
              placeholder="GM-REACT-2024-001-ABC123"
              className="flex-1 min-w-0 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 font-mono"
            />
            <button
              onClick={handleVerification}
              disabled={isVerifying || !verificationId.trim()}
              className="w-full sm:w-auto bg-mint-600 text-white px-5 sm:px-6 py-3 rounded-lg hover:bg-mint-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shrink-0"
            >
              {isVerifying ? (
                <RefreshCw className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Shield className="w-5 h-5 mr-2" />
                  Verify
                </>
              )}
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Enter the complete verification ID found on the certificate
          </p>
        </div>

        {/* Verification Result */}
        {verificationResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 rounded-lg ${
              verificationResult.valid ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
            }`}
          >
            <div className="flex items-start">
              {verificationResult.valid ? (
                <CheckCircle className="w-6 h-6 text-green-600 mr-3 mt-1" />
              ) : (
                <AlertCircle className="w-6 h-6 text-red-600 mr-3 mt-1" />
              )}
              <div className="flex-1">
                <h3 className={`font-semibold mb-2 ${
                  verificationResult.valid ? 'text-green-800' : 'text-red-800'
                }`}>
                  {verificationResult.valid ? 'Certificate Verified ✓' : 'Verification Failed'}
                </h3>
                
                {verificationResult.valid && verificationResult.certificate ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-green-800">Certificate Title</p>
                        <p className="text-green-700">{verificationResult.certificate.title}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-green-800">Course</p>
                        <p className="text-green-700">{verificationResult.certificate.course}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-green-800">Issue Date</p>
                        <p className="text-green-700">{new Date(verificationResult.issueDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-green-800">Instructor</p>
                        <p className="text-green-700">{verificationResult.certificate.instructor}</p>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-green-800 mb-2">Skills Validated</p>
                      <div className="flex flex-wrap gap-2">
                        {verificationResult.certificate.skills.map((skill) => (
                          <span key={skill} className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-green-200">
                      <div className="flex items-center text-sm text-green-700">
                        <Shield className="w-4 h-4 mr-1" />
                        Blockchain Verified: {verificationResult.blockchainVerified ? 'Yes' : 'No'}
                      </div>
                      <div className="text-sm text-green-600">
                        Verified on {new Date(verificationResult.verificationDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-red-700">{verificationResult.error}</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* How Verification Works */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">How Certificate Verification Works</h3>
        <div className="space-y-4">
          <div className="flex items-start">
            <div className="w-8 h-8 bg-mint-100 rounded-full flex items-center justify-center mr-3 mt-1">
              <span className="text-mint-600 font-semibold text-sm">1</span>
            </div>
            <div>
              <p className="font-medium">Unique Verification ID</p>
              <p className="text-sm text-gray-600">Each certificate gets a unique verification ID that cannot be duplicated</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-8 h-8 bg-mint-100 rounded-full flex items-center justify-center mr-3 mt-1">
              <span className="text-mint-600 font-semibold text-sm">2</span>
            </div>
            <div>
              <p className="font-medium">Blockchain Security</p>
              <p className="text-sm text-gray-600">Certificate data is secured on blockchain for immutable verification</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="w-8 h-8 bg-mint-100 rounded-full flex items-center justify-center mr-3 mt-1">
              <span className="text-mint-600 font-semibold text-sm">3</span>
            </div>
            <div>
              <p className="font-medium">Instant Verification</p>
              <p className="text-sm text-gray-600">Employers can verify certificates instantly using the verification ID</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <BackButton fallbackPath="/learning" />
        </div>
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Certificates</h1>
              <p className="text-gray-600 mt-1">Manage and verify your achievements</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center px-4 py-2 bg-mint-100 text-mint-700 rounded-lg hover:bg-mint-200">
                <Shield className="w-4 h-4 mr-2" />
                Blockchain Secured
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6 overflow-x-auto whitespace-nowrap border-b mb-6">
          <button
            onClick={() => setActiveTab('my-certificates')}
            className={`pb-3 px-2 border-b-2 transition-colors shrink-0 ${
              activeTab === 'my-certificates'
                ? 'border-mint-600 text-mint-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            My Certificates
          </button>
          <button
            onClick={() => setActiveTab('verification')}
            className={`pb-3 px-2 border-b-2 transition-colors shrink-0 ${
              activeTab === 'verification'
                ? 'border-mint-600 text-mint-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Verify Certificate
          </button>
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
            {activeTab === 'my-certificates' && <MyCertificatesTab />}
            {activeTab === 'verification' && <VerificationTab />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowShareModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-xl p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-semibold mb-4">Share Certificate</h3>
              <p className="text-gray-600 mb-6">
                Share your {selectedCertificate.title} certificate with others
              </p>
              
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  onClick={() => handleShare('linkedin')}
                  className="flex items-center justify-center p-3 border rounded-lg hover:bg-blue-50 hover:border-blue-300"
                >
                  <Linkedin className="w-5 h-5 text-blue-600 mr-2" />
                  LinkedIn
                </button>
                <button
                  onClick={() => handleShare('twitter')}
                  className="flex items-center justify-center p-3 border rounded-lg hover:bg-blue-50 hover:border-blue-300"
                >
                  <Twitter className="w-5 h-5 text-blue-400 mr-2" />
                  Twitter
                </button>
                <button
                  onClick={() => handleShare('facebook')}
                  className="flex items-center justify-center p-3 border rounded-lg hover:bg-blue-50 hover:border-blue-300"
                >
                  <Facebook className="w-5 h-5 text-blue-600 mr-2" />
                  Facebook
                </button>
                <button
                  onClick={() => handleShare('email')}
                  className="flex items-center justify-center p-3 border rounded-lg hover:bg-gray-50 hover:border-gray-300"
                >
                  <Mail className="w-5 h-5 text-gray-600 mr-2" />
                  Email
                </button>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm text-gray-600 mb-2">Certificate URL</p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={selectedCertificate.credentialUrl}
                    readOnly
                    className="flex-1 p-2 bg-gray-50 border rounded text-sm"
                  />
                  <button
                    onClick={() => handleShare('copy')}
                    className="p-2 bg-mint-600 text-white rounded hover:bg-mint-700"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <button
                onClick={() => setShowShareModal(false)}
                className="w-full mt-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CertificateSystem;
