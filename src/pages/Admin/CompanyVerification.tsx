import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building, 
  CheckCircle, 
  XCircle, 
  Clock, 
  FileText, 
  Download, 
  Eye,
  AlertTriangle,
  Globe,
  MapPin,
  Calendar,
  Users
} from 'lucide-react';
import BackButton from '../../components/common/BackButton';

interface Company {
  id: string;
  name: string;
  email: string;
  website: string;
  city: string;
  registrationDate: string;
  status: 'pending' | 'verified' | 'rejected';
  documents: {
    businessLicense: string;
    taxCertificate: string;
    bankStatement: string;
    companyProfile: string;
  };
  contactPerson: string;
  phoneNumber: string;
  employeeCount: string;
  businessType: string;
  description: string;
}

const CompanyVerification: React.FC = () => {
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [verificationNote, setVerificationNote] = useState('');

  const [companies] = useState<Company[]>([
    {
      id: '1',
      name: 'TechCorp Solutions',
      email: 'hr@techcorp.com',
      website: 'https://techcorp.com',
      city: 'Karachi',
      registrationDate: '2024-01-18',
      status: 'pending',
      contactPerson: 'Ahmed Khan',
      phoneNumber: '+92-300-1234567',
      employeeCount: '50-100',
      businessType: 'Software Development',
      description: 'Leading software development company specializing in web and mobile applications.',
      documents: {
        businessLicense: 'business_license_techcorp.pdf',
        taxCertificate: 'tax_cert_techcorp.pdf',
        bankStatement: 'bank_statement_techcorp.pdf',
        companyProfile: 'company_profile_techcorp.pdf'
      }
    },
    {
      id: '2',
      name: 'InnovateLab Pvt Ltd',
      email: 'contact@innovatelab.com',
      website: 'https://innovatelab.com',
      city: 'Islamabad',
      registrationDate: '2024-01-15',
      status: 'verified',
      contactPerson: 'Sarah Ahmed',
      phoneNumber: '+92-301-9876543',
      employeeCount: '20-50',
      businessType: 'Digital Marketing',
      description: 'Creative digital marketing agency helping businesses grow online.',
      documents: {
        businessLicense: 'business_license_innovate.pdf',
        taxCertificate: 'tax_cert_innovate.pdf',
        bankStatement: 'bank_statement_innovate.pdf',
        companyProfile: 'company_profile_innovate.pdf'
      }
    },
    {
      id: '3',
      name: 'DataFlow Systems',
      email: 'admin@dataflow.com',
      website: 'https://dataflow.com',
      city: 'Lahore',
      registrationDate: '2024-01-20',
      status: 'rejected',
      contactPerson: 'Ali Hassan',
      phoneNumber: '+92-302-5555555',
      employeeCount: '10-20',
      businessType: 'Data Analytics',
      description: 'Data analytics and business intelligence solutions provider.',
      documents: {
        businessLicense: 'business_license_dataflow.pdf',
        taxCertificate: 'tax_cert_dataflow.pdf',
        bankStatement: 'bank_statement_dataflow.pdf',
        companyProfile: 'company_profile_dataflow.pdf'
      }
    }
  ]);

  const handleVerificationAction = (companyId: string, action: 'approve' | 'reject', note: string) => {
    console.log(`${action} company ${companyId} with note: ${note}`);
    // Implement verification logic here
    setShowCompanyModal(false);
    setVerificationNote('');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return <CheckCircle className="w-4 h-4" />;
      case 'rejected': return <XCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const pendingCount = companies.filter(c => c.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <BackButton to="/admin" className="mb-4" />
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                <Building className="w-8 h-8 text-mint-600 mr-3" />
                Company Verification
              </h1>
              <p className="text-gray-600 mt-2">Review and verify company KYC documents</p>
            </div>
            {pendingCount > 0 && (
              <div className="bg-yellow-100 border border-yellow-300 rounded-lg px-4 py-2">
                <div className="flex items-center">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                  <span className="text-yellow-800 font-medium">
                    {pendingCount} companies awaiting verification
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending Review</p>
                <p className="text-2xl font-bold text-gray-900">
                  {companies.filter(c => c.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Verified</p>
                <p className="text-2xl font-bold text-gray-900">
                  {companies.filter(c => c.status === 'verified').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Rejected</p>
                <p className="text-2xl font-bold text-gray-900">
                  {companies.filter(c => c.status === 'rejected').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Companies List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Company Applications</h3>
          </div>
          
          <div className="divide-y divide-gray-200">
            {companies.map((company) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-6 hover:bg-gray-50"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Building className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="text-lg font-medium text-gray-900">{company.name}</h4>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(company.status)}`}>
                          {getStatusIcon(company.status)}
                          <span className="ml-1 capitalize">{company.status}</span>
                        </span>
                      </div>
                      
                      <div className="mt-1 flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Globe className="w-4 h-4 mr-1" />
                          {company.website}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {company.city}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(company.registrationDate).toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1" />
                          {company.employeeCount} employees
                        </div>
                      </div>
                      
                      <p className="mt-2 text-sm text-gray-600">{company.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        setSelectedCompany(company);
                        setShowCompanyModal(true);
                      }}
                      className="px-4 py-2 text-sm font-medium text-mint-600 hover:text-mint-700 border border-mint-300 rounded-lg hover:bg-mint-50 transition-colors"
                    >
                      Review Details
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Company Details Modal */}
        {showCompanyModal && selectedCompany && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-medium text-gray-900">Company Verification Details</h3>
                  <button
                    onClick={() => setShowCompanyModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XCircle className="w-6 h-6" />
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Company Information */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-medium text-gray-900 mb-4">Company Information</h4>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium text-gray-500">Company Name</label>
                          <p className="text-gray-900">{selectedCompany.name}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Email</label>
                          <p className="text-gray-900">{selectedCompany.email}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Website</label>
                          <a href={selectedCompany.website} target="_blank" rel="noopener noreferrer" 
                             className="text-mint-600 hover:text-mint-700">
                            {selectedCompany.website}
                          </a>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">City</label>
                          <p className="text-gray-900">{selectedCompany.city}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Business Type</label>
                          <p className="text-gray-900">{selectedCompany.businessType}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Employee Count</label>
                          <p className="text-gray-900">{selectedCompany.employeeCount}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Description</label>
                          <p className="text-gray-900">{selectedCompany.description}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h4>
                      <div className="space-y-3">
                        <div>
                          <label className="text-sm font-medium text-gray-500">Contact Person</label>
                          <p className="text-gray-900">{selectedCompany.contactPerson}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Phone Number</label>
                          <p className="text-gray-900">{selectedCompany.phoneNumber}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Documents */}
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Submitted Documents</h4>
                    <div className="space-y-3">
                      {Object.entries(selectedCompany.documents).map(([key, filename]) => (
                        <div key={key} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div className="flex items-center">
                            <FileText className="w-5 h-5 text-gray-400 mr-3" />
                            <div>
                              <p className="text-sm font-medium text-gray-900 capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </p>
                              <p className="text-xs text-gray-500">{filename}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button className="text-mint-600 hover:text-mint-700">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="text-gray-600 hover:text-gray-700">
                              <Download className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Verification Notes */}
                    {selectedCompany.status === 'pending' && (
                      <div className="mt-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Verification Notes
                        </label>
                        <textarea
                          value={verificationNote}
                          onChange={(e) => setVerificationNote(e.target.value)}
                          rows={4}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-mint-500 focus:border-transparent"
                          placeholder="Add notes about the verification decision..."
                        />
                      </div>
                    )}

                    {/* Action Buttons */}
                    {selectedCompany.status === 'pending' && (
                      <div className="flex space-x-3 mt-6">
                        <button
                          onClick={() => handleVerificationAction(selectedCompany.id, 'approve', verificationNote)}
                          className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                          Approve Company
                        </button>
                        <button
                          onClick={() => handleVerificationAction(selectedCompany.id, 'reject', verificationNote)}
                          className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                        >
                          Reject Application
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Verification Guidelines */}
                <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h5 className="text-sm font-medium text-blue-900 mb-2">Verification Guidelines</h5>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Verify business license is valid and matches company name</li>
                    <li>• Check tax certificate for compliance</li>
                    <li>• Review bank statements for financial stability</li>
                    <li>• Ensure company profile provides adequate business information</li>
                    <li>• Resolve verification within 7 business days</li>
                    <li>• Maintain evidence attachments for audit purposes</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyVerification;
