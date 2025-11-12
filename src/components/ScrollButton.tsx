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

      // Show scroll down suggestion after a very small scroll, but hide when near bottom
      const notAtBottom = currentScrollY + windowHeight < documentHeight - 100;
      setShowScrollDown(currentScrollY > 10 && notAtBottom);

      // Show scroll up suggestion ONLY when near bottom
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
          animate={{ opacity: 0.45, x: 0 }}
          exit={{ opacity: 0, x: 50 }}
          whileHover={{ opacity: 0.7, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={scrollToBottom}
          className="fixed right-3 sm:right-4 top-1/2 -translate-y-1/2 mt-10 z-10 bg-mint-600/80 text-white p-2 rounded-full shadow-none hover:bg-mint-700/80 transition-colors"
          title="Scroll to bottom"
        >
          <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.button>
      )}

      {/* Show on LEFT mid when at bottom scrolling up (scroll to top button) */}
      {showScrollUp && (
        <motion.button
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 0.45, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          whileHover={{ opacity: 0.7, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={scrollToTop}
          className="fixed left-3 sm:left-4 top-1/2 -translate-y-1/2 -mt-10 z-10 bg-mint-600/80 text-white p-2 rounded-full shadow-none hover:bg-mint-700/80 transition-colors"
          title="Scroll to top"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollButton;
