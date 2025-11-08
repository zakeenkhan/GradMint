import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface SubMenuItem {
  title: string;
  path: string;
  onClick?: (e: React.MouseEvent, path: string) => void;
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

  // Close on outside click (tap). Do not auto-close on window scroll so it feels fixed.
  useEffect(() => {
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Element;
      if (isOpen && containerRef.current && !containerRef.current.contains(target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchend', handleOutside, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchend', handleOutside);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="py-1">
      <div 
        className="flex items-center justify-between text-base font-medium text-gray-700 hover:text-mint-500 transition-colors"
      >
        <button
          type="button"
          className="flex-1 text-left py-2 cursor-pointer"
          onClick={() => setIsOpen((o) => !o)}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setIsOpen((o) => !o); } }}
          aria-expanded={isOpen}
          aria-controls={`submenu-${title}`}
        >
          {title}
        </button>
        <button
          type="button"
          className="p-2"
          aria-label={isOpen ? 'Collapse' : 'Expand'}
          onClick={() => setIsOpen((o) => !o)}
        >
          <ChevronDown className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>
      {isOpen && (
        <motion.div
          id={`submenu-${title}`}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="pl-4 mt-2 flex flex-col space-y-2"
        >
          {submenu.map((item) => (
            item.onClick ? (
              <button
                key={item.path}
                onClick={(e) => {
                  item.onClick!(e, item.path);
                  closeMenu();
                }}
                className="text-left text-base font-medium text-gray-600 hover:text-mint-500 transition-colors py-1"
              >
                {item.title}
              </button>
            ) : (
              <Link
                key={item.path}
                to={item.path}
                className="text-base font-medium text-gray-600 hover:text-mint-500 transition-colors py-1"
                onClick={closeMenu}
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

export default MobileNavDropdown;
