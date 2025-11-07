import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Award, CheckCircle, Edit3, Camera } from 'lucide-react';

interface ProfileHeroProps {
  name: string;
  location: string;
  bio: string;
  email: string;
  phone: string;
  avatar?: string;
  skills: string[];
  completeness: number;
  isPublic: boolean;
  onEdit?: () => void;
  onAvatarChange?: () => void;
}

const ProfileHero: React.FC<ProfileHeroProps> = ({
  name,
  location,
  bio,
  email,
  phone,
  avatar,
  skills,
  completeness,
  isPublic,
  onEdit,
  onAvatarChange
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden"
    >
      {/* Header Background */}
      <div className="h-32 bg-gradient-to-r from-mint-500 to-mint-600" />
      
      {/* Profile Content */}
      <div className="px-8 pb-8">
        <div className="flex flex-col md:flex-row items-start md:items-end -mt-16 mb-6">
          {/* Avatar */}
          <div className="relative group">
            <div className="w-32 h-32 rounded-full border-4 border-white bg-gray-200 overflow-hidden">
              {avatar ? (
                <img src={avatar} alt={name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-gray-400">
                  {name.charAt(0)}
                </div>
              )}
            </div>
            {onAvatarChange && (
              <button
                onClick={onAvatarChange}
                className="absolute bottom-0 right-0 p-2 bg-mint-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Camera className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Name and Actions */}
          <div className="flex-1 md:ml-6 mt-4 md:mt-0">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{name}</h1>
                <div className="flex items-center gap-4 mt-2 text-gray-600">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">{email}</span>
                    {onEdit && (
                      <button
                        onClick={onEdit}
                        className="ml-1 p-1 rounded hover:bg-gray-100"
                        title="Edit email"
                      >
                        <Edit3 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">{phone}</span>
                    {onEdit && (
                      <button
                        onClick={onEdit}
                        className="ml-1 p-1 rounded hover:bg-gray-100"
                        title="Edit phone"
                      >
                        <Edit3 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
              {onEdit && (
                <button
                  onClick={onEdit}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bio */}
        <p className="text-gray-700 mb-6">{bio}</p>

        {/* Skills */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Current Skills</h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-mint-100 text-mint-700 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Profile Completeness */}
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-mint-600" />
              <span className="font-semibold text-gray-900">Profile Completeness</span>
            </div>
            <span className="text-2xl font-bold text-mint-600">{completeness}%</span>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completeness}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-gradient-to-r from-mint-500 to-mint-600 h-3 rounded-full"
            />
          </div>

          {/* Completion Tips */}
          {completeness < 100 && (
            <div className="text-sm text-gray-600">
              {completeness < 80 ? (
                <p>Complete 80% — add GitHub projects and a CV to be discoverable.</p>
              ) : (
                <p>Almost there! Add a few more details to reach 100%.</p>
              )}
            </div>
          )}

          {completeness === 100 && (
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Profile Complete! You're ready to be discovered.</span>
            </div>
          )}
        </div>

        {/* Public Status Badge */}
        <div className="mt-4">
          {isPublic ? (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Profile is Public - Visible to Companies</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg">
              <Award className="w-4 h-4" />
              <span className="text-sm font-medium">Profile is Private - Only visible to you</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProfileHero;
