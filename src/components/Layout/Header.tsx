import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, GraduationCap, User, ChevronDown, ArrowLeft } from 'lucide-react';
import NavDropdown from './NavDropdown';
import MobileNavDropdown from './MobileNavDropdown';
import { useAuth } from '../../contexts/AuthContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isCompanyContext = (user?.role === 'company') || location.pathname.startsWith('/company');
  const [hasActiveTaskSession, setHasActiveTaskSession] = useState(false);
  const canGoBack = (typeof window !== 'undefined') ? window.history.length > 1 : false;
  const isHome = isCompanyContext ? location.pathname === '/company/home' : location.pathname === '/';

  // Check if company is registered
  const isCompanyRegistered = () => {
    try {
      const userKey = (user as any)?.id || (user as any)?.email || '';
      const keys = userKey
        ? [`gm_company_registration_${userKey}`, 'gm_company_registration']
        : ['gm_company_registration'];
      for (const key of keys) {
        const stored = localStorage.getItem(key);
        if (!stored) continue;
        const item = JSON.parse(stored);
        if (item && item.expiry && new Date().getTime() <= item.expiry) return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const handleCompanyNavClick = (e: React.MouseEvent, path: string) => {
    if (user?.role === 'company' && !isCompanyRegistered()) {
      e.preventDefault();
      navigate('/company/home');
      // Small delay to ensure navigation completes before scrolling
      setTimeout(() => {
        const registerSection = document.querySelector('[data-register-section]');
        registerSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
      navigate(path);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Detect active task session from localStorage (e.g., user is doing Quality Assurance task)
  useEffect(() => {
    const checkActiveTask = () => {
      try {
        const selectedSkill = localStorage.getItem('selectedSkill') || '';
        const currentTaskId = Number(localStorage.getItem('currentTaskId') || '');
        setHasActiveTaskSession(Boolean(selectedSkill) && !Number.isNaN(currentTaskId) && currentTaskId > 0);
      } catch (_) {
        setHasActiveTaskSession(false);
      }
    };
    checkActiveTask();
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'selectedSkill' || e.key === 'currentTaskId') checkActiveTask();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.profile-dropdown')) {
        setIsProfileDropdownOpen(false);
      }
    };

    if (isProfileDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isProfileDropdownOpen]);

  // Close mobile menu on scroll (mobile/tablet UX)
  useEffect(() => {
    const onScroll = () => {
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    const original = document.body.style.overflow;
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = original || '';
    }
    return () => {
      document.body.style.overflow = original || '';
    };
  }, [isMenuOpen]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const learningSubmenu = [
    { title: 'Assessment', path: '/ai-assessment' },
    { title: 'Courses', path: '/courses' },
    { title: 'Certificates', path: '/certificates' },
  ];

  // Check if user has passed any evaluation OR has an active task session
  const hasPassedEvaluation = (user?.passedSkills && user.passedSkills.length > 0) || hasActiveTaskSession;

  // Earning submenu - conditionally include "My Tasks" only if user has passed evaluation
  const earningSubmenu = [
    { title: 'Earning Overview', path: '/earning' },
    { title: 'Task Marketplace', path: '/earning/marketplace' },
    // Link My Tasks directly to Quality Assurance tasks
    ...(hasPassedEvaluation ? [{ title: 'My Tasks', path: '/earning/marketplace?skill=quality-assurance' }] : []),
    { title: 'My Wallet', path: '/wallet' },
  ];

  // Public Company submenu (for student side)
  const companyPublicSubmenu = [
    { title: 'Student Profile', path: '/portfolio' },
    { title: 'Search Company ', path: '/companies' },
  
  ];

  // (removed) Company private submenu no longer used; company links shown directly in mobile menu

  const communitySubmenu = [
    { title: 'Mentorship', path: '/community/mentorship' },
    { title: 'Forums & Discussions', path: '/community/forums' },
  ];

  

  return (
    <motion.header 
      className="fixed top-0 w-full z-[60]"
      animate={{ 
        backgroundColor: isMenuOpen
          ? 'rgba(255, 255, 255, 1)'
          : (isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0)'),
        boxShadow: (isMenuOpen || isScrolled)
          ? '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
          : 'none'
      }}
      transition={{ duration: 0.3 }}
    >
      <nav className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Back + Logo */}
          <div className="flex items-center">
            {canGoBack && !isHome && (
              <button
                aria-label="Go back"
                onClick={() => navigate(-1)}
                className="lg:hidden mr-2 p-2 rounded-lg hover:bg-gray-100"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            )}
            <Link to={isCompanyContext ? '/company/home' : '/'} className="flex items-center space-x-1 sm:space-x-2">
              <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8 text-mint-500" />
              <span className="font-poppins font-bold text-lg sm:text-xl bg-gradient-to-r from-mint-500 to-navy-500 bg-clip-text text-transparent">
                GradMint
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {/* Home */}
            {user?.role !== 'company' && (
              <Link to="/" className="text-sm lg:text-base text-gray-700 hover:text-mint-500 transition-colors font-medium">
                Home
              </Link>
            )}

            {/* Main nav items (always visible) */}
            <motion.div 
              className="flex items-center space-x-6 xl:space-x-8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {user?.role === 'company' ? (
                null
              ) : (
                <>
                  <NavDropdown title="Learning" path="/learning" submenu={learningSubmenu} />
                  <NavDropdown title="Earning" path="/earning" submenu={earningSubmenu} />
                  <NavDropdown title="Company" path="/companies" submenu={companyPublicSubmenu} />
                  <NavDropdown title="Community" path="/community" submenu={communitySubmenu} />
                </>
              )}
            </motion.div>

            {/* Profile/Account - Always visible */}
            <div 
              className="relative profile-dropdown"
              onMouseEnter={() => setIsProfileDropdownOpen(true)}
              onMouseLeave={() => setIsProfileDropdownOpen(false)}
            >
              {isAuthenticated ? (
                <button
                  className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <div className="w-8 h-8 bg-mint-500 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${isProfileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
              ) : (
                <button
                  className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${isProfileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
              )}
              
              <AnimatePresence>
                {isProfileDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border"
                  >
                    {isAuthenticated ? (
                      <>
                        <div className="px-4 py-2 border-b">
                          <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                          <p className="text-xs text-gray-500">{user?.email}</p>
                        </div>
                        {user?.role === 'company' ? (
                          <>
                            <Link
                              to="/company/dashboard"
                              className="block px-4 py-2 text-gray-700 hover:bg-mint-50 hover:text-mint-600"
                              onClick={(e) => { handleCompanyNavClick(e, '/company/dashboard'); setIsProfileDropdownOpen(false); }}
                            >
                              Dashboard
                            </Link>
                            <Link
                              to="/company/post-job"
                              className="block px-4 py-2 text-gray-700 hover:bg-mint-50 hover:text-mint-600"
                              onClick={(e) => { handleCompanyNavClick(e, '/company/post-job'); setIsProfileDropdownOpen(false); }}
                            >
                              Post Job
                            </Link>
                            <Link
                              to="/company/post-task"
                              className="block px-4 py-2 text-gray-700 hover:bg-mint-50 hover:text-mint-600"
                              onClick={(e) => { handleCompanyNavClick(e, '/company/post-task'); setIsProfileDropdownOpen(false); }}
                            >
                              Post Task
                            </Link>
                          </>
                        ) : (
                          <>
                            <Link
                              to="/dashboard"
                              className="block px-4 py-2 text-gray-700 hover:bg-mint-50 hover:text-mint-600"
                              onClick={() => setIsProfileDropdownOpen(false)}
                            >
                              Dashboard
                            </Link>
                            <Link
                              to="/profile"
                              className="block px-4 py-2 text-gray-700 hover:bg-mint-50 hover:text-mint-600"
                              onClick={() => setIsProfileDropdownOpen(false)}
                            >
                              Profile
                            </Link>
                            <Link
                              to="/certificates"
                              className="block px-4 py-2 text-gray-700 hover:bg-mint-50 hover:text-mint-600"
                              onClick={() => setIsProfileDropdownOpen(false)}
                            >
                              Certificates
                            </Link>
                            <Link
                              to="/wallet"
                              className="block px-4 py-2 text-gray-700 hover:bg-mint-50 hover:text-mint-600"
                              onClick={() => setIsProfileDropdownOpen(false)}
                            >
                              Wallet
                            </Link>
                          </>
                        )}
                        {user?.role === 'admin' && (
                          <>
                            <hr className="my-2" />
                            <Link
                              to="/admin"
                              className="block px-4 py-2 text-gray-700 hover:bg-mint-50 hover:text-mint-600"
                              onClick={() => setIsProfileDropdownOpen(false)}
                            >
                              Admin Panel
                            </Link>
                          </>
                        )}
                        <hr className="my-2" />
                        <button
                          onClick={() => {
                            handleLogout();
                            setIsProfileDropdownOpen(false);
                          }}
                          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-mint-50 hover:text-mint-600"
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          className="block px-4 py-2 text-gray-700 hover:bg-mint-50 hover:text-mint-600"
                          onClick={() => setIsProfileDropdownOpen(false)}
                        >
                          Sign In
                        </Link>
                        <Link
                          to="/register"
                          className="block px-4 py-2 text-gray-700 hover:bg-mint-50 hover:text-mint-600"
                          onClick={() => setIsProfileDropdownOpen(false)}
                        >
                          Sign Up
                        </Link>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-x-0 top-14 sm:top-16 bottom-0 z-[70] bg-white backdrop-blur-sm border-t"
            >
              <div className="h-full overflow-y-auto">
                <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4 flex flex-col space-y-1">
                  {/* Home link (mobile) */}
                  {user?.role !== 'company' && (
                    <Link
                      to="/"
                      className="text-base font-medium text-gray-700 hover:text-mint-500 transition-colors py-2 block"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Home
                    </Link>
                  )}
                  {user?.role === 'company' ? (
                    null
                  ) : (
                    <>
                      <MobileNavDropdown title="Learning" path="/learning" submenu={learningSubmenu} closeMenu={() => setIsMenuOpen(false)} />
                      <MobileNavDropdown title="Earning" path="/earning" submenu={earningSubmenu} closeMenu={() => setIsMenuOpen(false)} />
                      <MobileNavDropdown title="Company" path="/companies" submenu={companyPublicSubmenu} closeMenu={() => setIsMenuOpen(false)} />
                      <MobileNavDropdown title="Community" path="/community" submenu={communitySubmenu} closeMenu={() => setIsMenuOpen(false)} />
                    </>
                  )}

                  {/* Profile Section */}
                  <div className="border-t pt-2 mt-2">
                    {isAuthenticated ? (
                      <>
                        <div className="px-2 py-2 mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-mint-500 rounded-full flex items-center justify-center">
                              <User className="w-6 h-6 text-white" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-gray-900 leading-tight">{user?.name}</p>
                              <p className="text-xs text-gray-500 leading-tight max-w-[220px] sm:max-w-[260px] truncate">{user?.email}</p>
                            </div>
                          </div>
                        </div>
                        {user?.role === 'company' ? (
                          <>
                            <Link to="/company/dashboard" className="text-base font-medium text-gray-700 hover:text-mint-500 transition-colors py-2 block" onClick={(e) => { handleCompanyNavClick(e as any, '/company/dashboard'); setIsMenuOpen(false); }}>
                              Dashboard
                            </Link>
                            <Link to="/company/post-job" className="text-base font-medium text-gray-700 hover:text-mint-500 transition-colors py-2 block" onClick={(e) => { handleCompanyNavClick(e as any, '/company/post-job'); setIsMenuOpen(false); }}>
                              Post Job
                            </Link>
                            <Link to="/company/post-task" className="text-base font-medium text-gray-700 hover:text-mint-500 transition-colors py-2 block" onClick={(e) => { handleCompanyNavClick(e as any, '/company/post-task'); setIsMenuOpen(false); }}>
                              Post Task
                            </Link>
                          </>
                        ) : (
                          <>
                            <Link to="/dashboard" className="text-base font-medium text-gray-700 hover:text-mint-500 transition-colors py-2 block" onClick={() => setIsMenuOpen(false)}>
                              Dashboard
                            </Link>
                            <Link to="/profile" className="text-base font-medium text-gray-700 hover:text-mint-500 transition-colors py-2 block" onClick={() => setIsMenuOpen(false)}>
                              Profile
                            </Link>
                            <Link to="/certificates" className="text-base font-medium text-gray-700 hover:text-mint-500 transition-colors py-2 block" onClick={() => setIsMenuOpen(false)}>
                              Certificates
                            </Link>
                            <Link to="/wallet" className="text-base font-medium text-gray-700 hover:text-mint-500 transition-colors py-2 block" onClick={() => setIsMenuOpen(false)}>
                              Wallet
                            </Link>
                          </>
                        )}
                        {user?.role === 'admin' && (
                          <Link to="/admin" className="text-base font-medium text-gray-700 hover:text-mint-500 transition-colors py-2 block" onClick={() => setIsMenuOpen(false)}>
                            Admin Panel
                          </Link>
                        )}
                        <button onClick={() => {handleLogout(); setIsMenuOpen(false);}} className="text-left text-base font-medium text-red-600 hover:text-red-700 transition-colors py-2 w-full">
                          Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center space-x-3 px-2 py-2 mb-2">
                          <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center">
                            <User className="w-6 h-6 text-white" />
                          </div>
                          <span className="text-sm font-medium text-gray-700">Account</span>
                        </div>
                        <Link to="/login" className="text-base font-medium text-gray-700 hover:text-mint-500 transition-colors py-2 block" onClick={() => setIsMenuOpen(false)}>
                          Sign In
                        </Link>
                        <Link to="/register" className="text-base font-medium text-mint-600 hover:text-mint-700 transition-colors py-2 block" onClick={() => setIsMenuOpen(false)}>
                          Sign Up
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;
