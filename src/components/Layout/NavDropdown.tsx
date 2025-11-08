import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface SubMenuItem {
  title: string;
  path: string;
  onClick?: (e: React.MouseEvent, path: string) => void;
}

interface NavDropdownProps {
  title: string;
  path?: string;
  submenu: SubMenuItem[];
  onTopClick?: (e: React.MouseEvent, path: string) => void;
}

const NavDropdown: React.FC<NavDropdownProps> = ({ title, path, submenu, onTopClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150); // Small delay to prevent flickering
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div 
      className="relative" 
      ref={dropdownRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {path ? (
        <Link
          to={path}
          onClick={onTopClick ? (e) => onTopClick(e, path) : undefined}
          className="flex items-center space-x-1 text-sm lg:text-base text-gray-700 hover:text-mint-500 transition-colors font-medium"
        >
          <span>{title}</span>
        </Link>
      ) : (
        <button
          type="button"
          className="flex items-center space-x-1 text-sm lg:text-base text-gray-700 hover:text-mint-500 transition-colors font-medium"
        >
          <span>{title}</span>
        </button>
      )}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className="absolute left-0 mt-2 w-44 sm:w-48 bg-white rounded-lg shadow-lg py-2 border z-50"
        >
          {submenu.map((item) => (
            item.onClick ? (
              <button
                key={item.path}
                onClick={(e) => item.onClick!(e, item.path)}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-mint-50 hover:text-mint-600"
              >
                {item.title}
              </button>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className="block px-4 py-2 text-gray-700 hover:bg-mint-50 hover:text-mint-600"
              >
                {item.title}
              </Link>
            )
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default NavDropdown;

