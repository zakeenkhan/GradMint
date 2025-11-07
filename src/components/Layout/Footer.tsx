import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Facebook, Twitter, Linkedin, Github, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-500 text-white">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-3 sm:mb-4">
              <GraduationCap className="h-6 w-6 sm:h-8 sm:w-8 text-mint-400" />
              <span className="font-poppins font-bold text-lg sm:text-xl">GradMint</span>
            </div>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Empowering fresh IT graduates in Islamabad with skills, experience, and opportunities.
            </p>
            <div className="flex space-x-3 sm:space-x-4 mt-3 sm:mt-4">
              <a href="https://facebook.com/gradmint" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-mint-400 transition-colors p-1">
                <Facebook className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <a href="https://twitter.com/gradmint" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-mint-400 transition-colors p-1">
                <Twitter className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <a href="https://linkedin.com/company/gradmint" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-mint-400 transition-colors p-1">
                <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
              <a href="https://github.com/gradmint" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-mint-400 transition-colors p-1">
                <Github className="h-4 w-4 sm:h-5 sm:w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-poppins font-semibold text-base sm:text-lg mb-3 sm:mb-4">Quick Links</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-mint-400 transition-colors text-sm sm:text-base block py-1">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-gray-300 hover:text-mint-400 transition-colors text-sm sm:text-base block py-1">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/tasks" className="text-gray-300 hover:text-mint-400 transition-colors text-sm sm:text-base block py-1">
                  Earn Money
                </Link>
              </li>
              <li>
                <Link to="/companies" className="text-gray-300 hover:text-mint-400 transition-colors text-sm sm:text-base block py-1">
                  Companies
                </Link>
              </li>
              <li>
                <Link to="/community" className="text-gray-300 hover:text-mint-400 transition-colors text-sm sm:text-base block py-1">
                  Community
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-poppins font-semibold text-base sm:text-lg mb-3 sm:mb-4">Resources</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <Link to="/blog" className="text-gray-300 hover:text-mint-400 transition-colors text-sm sm:text-base block py-1">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/career-guide" className="text-gray-300 hover:text-mint-400 transition-colors text-sm sm:text-base block py-1">
                  Career Guide
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-mint-400 transition-colors text-sm sm:text-base block py-1">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-gray-300 hover:text-mint-400 transition-colors text-sm sm:text-base block py-1">
                  Support
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-300 hover:text-mint-400 transition-colors text-sm sm:text-base block py-1">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-300 hover:text-mint-400 transition-colors text-sm sm:text-base block py-1">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-poppins font-semibold text-base sm:text-lg mb-3 sm:mb-4">Contact Us</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-mint-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm sm:text-base">
                  Blue Area, Islamabad, Pakistan
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-mint-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm sm:text-base">+92 343 9644996</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-mint-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm sm:text-base break-all">info@gradmint.pk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 sm:mt-8 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
            <p className="text-gray-400 text-xs sm:text-sm">
              © 2025 GradMint. All rights reserved.
            </p>
            <p className="text-gray-400 text-xs sm:text-sm mt-2 sm:mt-0">
              🎯 Serving Islamabad Region
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
