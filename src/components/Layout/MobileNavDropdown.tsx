import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface SubMenuItem {
  title: string;
  path: string;
}

interface MobileNavDropdownProps {
  title: string;
  path: string;
  submenu: SubMenuItem[];
  closeMenu: () => void;
}

const MobileNavDropdown: React.FC<MobileNavDropdownProps> = ({ title, path, submenu, closeMenu }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Close on outside click (tap) and on scroll
  useEffect(() => {
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Element;
      if (isOpen && containerRef.current && !containerRef.current.contains(target)) {
        setIsOpen(false);
      }
    };
    const handleScroll = () => {
      if (isOpen) setIsOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="py-1" onMouseLeave={() => setIsOpen(false)}>
      <div 
        className="flex items-center justify-between text-base font-medium text-gray-700 hover:text-mint-500 transition-colors cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Link to={path} onClick={(e) => e.stopPropagation()}>{title}</Link>
        <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="pl-4 mt-2 flex flex-col space-y-2"
        >
          {submenu.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="text-base font-medium text-gray-600 hover:text-mint-500 transition-colors py-1"
              onClick={closeMenu}
            >
              {item.title}
            </Link>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default MobileNavDropdown;
