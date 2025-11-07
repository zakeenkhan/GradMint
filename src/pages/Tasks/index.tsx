import React from 'react';
import { motion } from 'framer-motion';
import ScrollButton from '../../components/ScrollButton';

const Tasks: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8">
      <ScrollButton />
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20"
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-bold text-gray-900 mb-3 sm:mb-4">
            Tasks Marketplace Coming Soon
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600">
            Earn money by completing real projects. Available soon!
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Tasks;
