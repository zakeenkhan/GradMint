import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface BackButtonProps {
  to?: string;
  label?: string;
  className?: string;
  fallbackPath?: string;
}

const BackButton: React.FC<BackButtonProps> = ({ 
  to, 
  label = "Back", 
  className = "", 
  fallbackPath = "/"
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) {
      navigate(to);
      return;
    }
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate(fallbackPath);
  };

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`flex items-center space-x-2 text-gray-600 hover:text-mint-600 transition-colors font-medium ${className}`}
    >
      <ArrowLeft className="w-4 h-4" />
      <span>{label}</span>
    </motion.button>
  );
};

export default BackButton;
