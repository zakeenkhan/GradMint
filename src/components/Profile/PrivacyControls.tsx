import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Unlock, Eye, EyeOff, Shield, AlertCircle, CheckCircle } from 'lucide-react';

interface PrivacyControlsProps {
  isProfilePublic: boolean;
  onToggleProfileVisibility: () => void;
  showCompanyPreview: boolean;
  onToggleCompanyPreview: () => void;
  completedTasks: number;
  completedProjects: number;
}

const PrivacyControls: React.FC<PrivacyControlsProps> = ({
  isProfilePublic,
  onToggleProfileVisibility,
  showCompanyPreview,
  onToggleCompanyPreview,
  completedTasks,
  completedProjects
}) => {
  const isGMCertified = completedTasks >= 20 && completedProjects >= 5;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6">
      <div className="flex items-center gap-2 mb-6">
        <Shield className="w-6 h-6 text-mint-600" />
        <h2 className="text-2xl font-bold text-gray-900">Privacy & Visibility</h2>
      </div>

      {/* GM Certified Badge */}
      {isGMCertified && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-6 p-4 bg-gradient-to-r from-mint-500 to-mint-600 rounded-xl text-white"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-white/20 rounded-lg">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg">GM Certified Professional</h3>
              <p className="text-sm opacity-90">
                You've completed {completedTasks} tasks and {completedProjects} projects!
              </p>
            </div>
          </div>
          <button
            onClick={onToggleProfileVisibility}
            className="w-full mt-3 py-2 bg-white text-mint-600 font-semibold rounded-lg hover:bg-mint-50 transition-colors"
          >
            Share Portfolio with Companies
          </button>
        </motion.div>
      )}

      {/* Profile Visibility Toggle */}
      <div className="border rounded-xl p-4 sm:p-5 mb-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              {isProfilePublic ? (
                <Unlock className="w-5 h-5 text-green-600" />
              ) : (
                <Lock className="w-5 h-5 text-gray-400" />
              )}
              <h3 className="font-semibold text-gray-900">
                {isProfilePublic ? 'Public Profile' : 'Private Profile'}
              </h3>
            </div>
            <p className="text-sm text-gray-600 mb-3 break-words whitespace-normal">
              {isProfilePublic
                ? 'Your profile is visible to companies and recruiters. They can see your certificates, tasks, and portfolio.'
                : 'Your profile is private. Only you can see your portfolio. Make it public to be discovered by companies.'}
            </p>
            {!isGMCertified && !isProfilePublic && (
              <div className="flex items-start gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800 leading-snug w-full">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <p className="break-words whitespace-normal">
                  Complete {20 - completedTasks} more tasks and {5 - completedProjects} more projects to earn the "GM Certified Professional" badge and unlock full visibility.
                </p>
              </div>
            )}
          </div>
          <button
            onClick={onToggleProfileVisibility}
            className={`sm:ml-4 self-start sm:self-auto relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
              isProfilePublic ? 'bg-green-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                isProfilePublic ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Company Preview Toggle */}
      <div className="border rounded-xl p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              {showCompanyPreview ? (
                <Eye className="w-5 h-5 text-mint-600" />
              ) : (
                <EyeOff className="w-5 h-5 text-gray-400" />
              )}
              <h3 className="font-semibold text-gray-900">Company-Facing Preview</h3>
            </div>
            <p className="text-sm text-gray-600 break-words whitespace-normal">
              {showCompanyPreview
                ? 'Viewing your profile as companies see it. This is what employers will see when they visit your portfolio.'
                : 'Toggle to see what companies will see when they view your profile.'}
            </p>
          </div>
          <button
            onClick={onToggleCompanyPreview}
            className={`sm:ml-4 self-start sm:self-auto relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
              showCompanyPreview ? 'bg-mint-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                showCompanyPreview ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Privacy Tips */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start gap-2">
          <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-blue-900">
            <p className="font-semibold mb-1">Privacy Tips</p>
            <ul className="list-disc list-inside space-y-1 text-blue-800">
              <li>You can toggle individual certificates, tasks, and projects to public/private</li>
              <li>Your email and phone are never shared without your permission</li>
              <li>Companies can only contact you through the platform messaging system</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyControls;
