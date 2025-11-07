import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import ScrollButton from '../../components/ScrollButton';

const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8">
      <ScrollButton />
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-2xl sm:text-3xl font-poppins font-bold text-gray-900 mb-6 sm:mb-8">
            My Profile
          </h1>
          
          <div className="bg-white rounded-lg sm:rounded-xl shadow-md p-4 sm:p-6">
            <div className="flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-mint-500 rounded-full flex items-center justify-center text-white text-xl sm:text-2xl font-bold">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">{user?.name || 'User'}</h2>
                <p className="text-sm sm:text-base text-gray-600">{user?.email}</p>
              </div>
            </div>
            
            <p className="text-sm sm:text-base text-gray-600">
              Profile management features coming soon!
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
