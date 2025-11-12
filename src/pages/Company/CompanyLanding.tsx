import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, Filter, MapPin, Briefcase, Star, 
  CheckCircle, Users, Building, ArrowRight,
  Sparkles, Target, Award
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { companiesData, Company } from '../../data/companies';
import ScrollButton from '../../components/ScrollButton';

const CompanyLanding: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedJobType, setSelectedJobType] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');


  const companies: Company[] = companiesData;

  const industries = [
    'All Industries',
    'IT & Software',
    'Cybersecurity',
    'UI/UX Design',
    'AI & Machine Learning',
    'Web Development',
    'Data Science',
    'Cloud Computing',
    'DevOps',
    'Mobile Development',
    'Blockchain',
    'FinTech',
    'E-commerce',
    'EdTech',
    'Digital Marketing'
  ];
  const jobTypes = ['All Types', 'Internship', 'Part-time', 'Task-based', 'Full-time'];
  const locations = [
    'All Locations',
    'Blue Area',
    'F-6', 'F-7', 'F-8', 'F-9', 'F-10', 'F-11', 'E-11',
    'G-5', 'G-6', 'G-7', 'G-8', 'G-9', 'G-10', 'G-11', 'G-13',
    'H-8', 'H-9',
    'I-8', 'I-9', 'I-10', 'I-11',
    'Saddar, Rawalpindi', 'Satellite Town, Rawalpindi', 'Commercial Market, Rawalpindi',
    'Bahria Town, Rawalpindi', 'DHA, Rawalpindi', 'Peshawar Road, Rawalpindi', 'Chaklala, Rawalpindi'
  ];

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         company.industry.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesIndustry = selectedIndustry === 'all' || company.industry === selectedIndustry;
    const matchesLocation = selectedLocation === 'all' || company.location.includes(selectedLocation);
    return matchesSearch && matchesIndustry && matchesLocation;
  });

  

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div id="company-hero" className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-mint-900 text-white overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-mint-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 py-16 md:py-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-mint-500/20 border border-mint-500/50 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-mint-400" />
              <span className="text-sm font-medium text-mint-300">AI-Powered Career Matching</span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Where Talent Meets
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint-400 to-mint-600"> Opportunity</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Graduates can apply for paid internships, micro-tasks, and full-time positions across verified Islamabad companies.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => document.getElementById('company-explorer')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-all transform hover:scale-105 font-semibold flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5" />
                Explore Companies
              </button>
              <button
                onClick={() => navigate('/portfolio')}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-lg hover:bg-white/20 transition-all font-semibold flex items-center justify-center gap-2"
              >
                <Target className="w-5 h-5" />
                Complete Your Profile
              </button>
            </div>
            {/* Scroll control removed on request */}
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 md:mt-16"
          >
            {[
              { icon: Building, label: 'Verified Companies', value: '150+' },
              { icon: Users, label: 'Active Students', value: '5,000+' },
              { icon: Briefcase, label: 'Open Positions', value: '320+' },
              { icon: Award, label: 'Successful Hires', value: '1,200+' }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-mint-400" />
                <p className="text-3xl font-bold mb-1">{stat.value}</p>
                <p className="text-sm text-gray-300">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F9FAFB"/>
          </svg>
        </div>
      </div>

      {/* Company Explorer Section */}
      <div id="company-explorer" className="container mx-auto px-4 pt-8 sm:pt-10 pb-12 sm:pb-16 scroll-mt-24 sm:scroll-mt-28">
        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Discover Companies</h2>
          
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search companies or roles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-mint-500 transition-colors"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 appearance-none bg-white cursor-pointer"
              >
                {industries.map((industry) => (
                  <option key={industry} value={industry === 'All Industries' ? 'all' : industry}>
                    {industry}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                value={selectedJobType}
                onChange={(e) => setSelectedJobType(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 appearance-none bg-white cursor-pointer"
              >
                {jobTypes.map((type) => (
                  <option key={type} value={type === 'All Types' ? 'all' : type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 appearance-none bg-white cursor-pointer"
              >
                {locations.map((location) => (
                  <option key={location} value={location === 'All Locations' ? 'all' : location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Company Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {filteredCompanies.map((company, index) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0, 200, 150, 0.15)' }}
              className="bg-white rounded-xl shadow-lg p-2.5 sm:p-5 cursor-pointer border-2 border-transparent hover:border-mint-500 transition-all"
              onClick={() => navigate(`/company/${company.id}`, { state: { company } })}
            >
              {/* Company Header */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 sm:w-14 sm:h-14 bg-gradient-to-br from-mint-500 to-mint-600 rounded-xl flex items-center justify-center text-white font-bold text-base sm:text-xl flex-shrink-0">
                    {company.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <h3 className="font-bold text-gray-900 text-sm sm:text-lg truncate max-w-[130px] sm:max-w-[180px]">{company.name}</h3>
                      {company.verified && (
                        <CheckCircle className="w-4 h-4 text-mint-600" />
                      )}
                    </div>
                    <p className="text-[11px] sm:text-sm text-gray-600 truncate max-w-[180px]">{company.industry}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-[11px] sm:text-sm text-gray-600 mb-2 leading-snug line-clamp-2 break-words whitespace-normal">{company.description}</p>

              {/* Stats */}
              <div className="flex items-center justify-between mb-2 text-[11px] sm:text-sm gap-2 min-w-0">
                <div className="flex items-center gap-1 min-w-0">
                  <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-600 truncate max-w-[110px] sm:max-w-[180px]">{company.location}</span>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold text-gray-900">{company.rating}</span>
                  <span className="text-gray-500">({company.reviewCount})</span>
                </div>
              </div>

              {/* Open Roles Badge */}
              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-mint-600" />
                  <span className="text-xs sm:text-sm font-semibold text-gray-900 leading-snug">
                    {company.openRoles} Open Roles
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-mint-600" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredCompanies.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Building className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No companies found</h3>
            <p className="text-gray-600">Try adjusting your filters or search query</p>
          </motion.div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-mint-600 to-mint-700 py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Start Your Career Journey?
            </h2>
            <p className="text-mint-100 mb-8 max-w-2xl mx-auto">
              Join thousands of students who have found their dream jobs through Graduation Mint
            </p>
            <button
              onClick={() => navigate('/portfolio')}
              className="px-8 py-4 bg-white text-mint-600 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 font-semibold inline-flex items-center gap-2"
            >
              <Target className="w-5 h-5" />
              Complete Your Profile
            </button>
          </motion.div>
        </div>
      </div>

      {/* Subtle scroll suggestion buttons */}
      <ScrollButton />
    </div>
  );
};

export default CompanyLanding;
