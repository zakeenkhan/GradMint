import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, ArrowDown } from 'lucide-react';

const ScrollButton: React.FC = () => {
  const [showScrollDown, setShowScrollDown] = useState(false);
  const [showScrollUp, setShowScrollUp] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Show scroll down button when scrolling from top (not at bottom)
      const notAtBottom = currentScrollY + windowHeight < documentHeight - 100;
      setShowScrollDown(currentScrollY > 100 && notAtBottom);
      
      // Show scroll up button when near or at bottom
      const nearBottom = currentScrollY + windowHeight >= documentHeight - 300;
      setShowScrollUp(nearBottom);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {/* Show on RIGHT mid when scrolling down from top (scroll to bottom button) */}
      {showScrollDown && (
        <motion.button
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 0.6, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          whileHover={{ opacity: 1, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToBottom}
          className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 bg-mint-600 text-white p-2 sm:p-3 rounded-full shadow-md hover:bg-mint-700 transition-colors"
          title="Scroll to bottom"
        >
          <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.button>
      )}

      {/* Show on LEFT mid when at bottom scrolling up (scroll to top button) */}
      {showScrollUp && (
        <motion.button
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 0.6, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          whileHover={{ opacity: 1, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 bg-mint-600 text-white p-2 sm:p-3 rounded-full shadow-md hover:bg-mint-700 transition-colors"
          title="Scroll to top"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollButton;
