import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Briefcase, Users, TrendingUp, Award, Target, CheckCircle,
  Clock, DollarSign, FileText, Search, BarChart3, MessageSquare,
  Shield, Zap, Globe, ArrowRight, Building2, Sparkles, Mail, Phone, MapPin, Building
} from 'lucide-react';
import ScrollButton from '../../components/ScrollButton';

const CompanyHomeLanding: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const userKey = (user as any)?.id || (user as any)?.email || 'anon';
  const [formData, setFormData] = useState({
    companyName: '',
    website: '',
    industry: '',
    size: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    city: ''
  });
  const [saved, setSaved] = useState(false);
  const registerSectionRef = useRef<HTMLDivElement>(null);

  const STORAGE_KEY = `gm_company_registration_${userKey}`;

  const setWithExpiry = (key: string, value: any, ttlMs: number) => {
    const now = new Date().getTime();
    const item = { value, expiry: now + ttlMs };
    localStorage.setItem(key, JSON.stringify(item));
  };

  const getWithExpiry = (key: string) => {
    const itemStr = localStorage.getItem(key);
    if (!itemStr) return null;
    try {
      const item = JSON.parse(itemStr);
      if (new Date().getTime() > item.expiry) {
        localStorage.removeItem(key);
        return null;
      }
      return item.value;
    } catch {
      localStorage.removeItem(key);
      return null;
    }
  };

  useEffect(() => {
    const stored = getWithExpiry(STORAGE_KEY);
    if (stored) {
      setFormData(stored);
      setSaved(true);
    }
  }, [STORAGE_KEY]);

  // Auto-scroll first-time company users to the register section (once per browser)
  useEffect(() => {
    if (!saved) {
      const ONCE_KEY = `gm_company_autoscroll_done_${userKey}`;
      const already = localStorage.getItem(ONCE_KEY);
      if (!already) {
        const t = setTimeout(() => {
          registerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);
        localStorage.setItem(ONCE_KEY, '1');
        return () => clearTimeout(t);
      }
    }
  }, [saved, userKey]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegisterCompany = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Save for 7 days
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    setWithExpiry(STORAGE_KEY, formData, sevenDaysMs);
    setSaved(true);
    // Redirect to the main company home after successful save
    try {
      navigate('/company/home');
    } catch {}
  };

  const clearRegistration = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSaved(false);
    setFormData({
      companyName: '',
      website: '',
      industry: '',
      size: '',
      contactName: '',
      contactEmail: '',
      contactPhone: '',
      city: ''
    });
  };

  const features = [
    {
      icon: Users,
      title: 'Access Top Talent',
      description: 'Connect with verified graduates from top universities in Islamabad',
      color: 'from-mint-500 to-mint-600'
    },
    {
      icon: Target,
      title: 'Post Tasks & Jobs',
      description: 'Hire for micro-tasks, internships, or full-time positions',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: BarChart3,
      title: 'Track Applications',
      description: 'Manage applicants and track hiring progress in real-time',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Shield,
      title: 'Verified Profiles',
      description: 'All candidates are verified with certificates and completed tasks',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const stats = [
    { icon: Users, label: 'Active Candidates', value: '5,000+' },
    { icon: Building2, label: 'Companies Hiring', value: '150+' },
    { icon: Briefcase, label: 'Jobs Posted', value: '320+' },
    { icon: Award, label: 'Successful Hires', value: '1,200+' }
  ];

  const howItWorks = [
    {
      step: '1',
      icon: FileText,
      title: 'Create Company Profile',
      description: 'Set up your company profile with details, culture, and benefits'
    },
    {
      step: '2',
      icon: Briefcase,
      title: 'Post Jobs or Tasks',
      description: 'Create job listings or micro-tasks with requirements and budget'
    },
    {
      step: '3',
      icon: Search,
      title: 'Review Applications',
      description: 'Browse qualified candidates and review their portfolios'
    },
    {
      step: '4',
      icon: CheckCircle,
      title: 'Hire & Collaborate',
      description: 'Select candidates and start working together seamlessly'
    }
  ];

  const benefits = [
    { icon: Clock, title: 'Save Time', description: 'Pre-screened candidates ready to work' },
    { icon: DollarSign, title: 'Cost Effective', description: 'Flexible pricing for tasks and roles' },
    { icon: TrendingUp, title: 'Quality Talent', description: 'Verified skills and certifications' },
    { icon: MessageSquare, title: 'Direct Communication', description: 'Built-in messaging and collaboration' },
    { icon: Zap, title: 'Fast Hiring', description: 'Hire in days, not weeks' },
    { icon: Globe, title: 'Local Focus', description: 'Islamabad-based talent pool' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-navy-900 via-navy-800 to-mint-900 text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-mint-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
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
              <span className="text-sm font-medium text-mint-300">Trusted by 150+ Companies</span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Hire Top Talent from
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint-400 to-mint-600"> Pakistan</span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Connect with verified graduates, post jobs or micro-tasks, and build your team with GradMint's talent marketplace.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  if (!saved) {
                    registerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  } else {
                    navigate('/company/dashboard');
                  }
                }}
                className="px-8 py-4 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-all transform hover:scale-105 font-semibold flex items-center justify-center gap-2"
              >
                <Briefcase className="w-5 h-5" />
                Go to Dashboard
              </button>
              <button
                onClick={() => {
                  if (!saved) {
                    registerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  } else {
                    navigate('/company/post-job');
                  }
                }}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-lg hover:bg-white/20 transition-all font-semibold flex items-center justify-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Post a Job
              </button>
              <button
                onClick={() => {
                  if (!saved) {
                    registerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  } else {
                    navigate('/company/post-task');
                  }
                }}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-lg hover:bg-white/20 transition-all font-semibold flex items-center justify-center gap-2"
              >
                <FileText className="w-5 h-5" />
                Post a Task
              </button>
            </div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          >
            {stats.map((stat, index) => (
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

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Companies Choose <span className="text-mint-600">GradMint</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to find, hire, and manage top talent in one platform
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-shadow"
            >
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-3 sm:mb-4`}>
                <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <h3 className="text-base sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">{feature.title}</h3>
              <p className="text-sm sm:text-base text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How <span className="text-mint-600">GradMint</span> Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start hiring in 4 simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {howItWorks.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-center">
                  <div className="relative inline-block mb-3 sm:mb-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-mint-500 to-mint-600 flex items-center justify-center text-white font-bold text-xl sm:text-2xl">
                      {item.step}
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-mint-100 flex items-center justify-center">
                      <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-mint-600" />
                    </div>
                  </div>
                  <h3 className="text-base sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">{item.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600">{item.description}</p>
                </div>
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-mint-300 to-transparent -ml-4"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Register Your Company */}
      <div ref={registerSectionRef} data-register-section className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Register your <span className="text-mint-600">Company</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Save your company details securely in your browser for 7 days. You can update these anytime.
            </p>
          </motion.div>

          {!saved ? (
            <div className="max-w-4xl mx-auto bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <form onSubmit={handleRegisterCompany} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Company Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Building className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 focus:border-transparent"
                      placeholder="e.g. Tech Corp Pvt. Ltd."
                      required
                    />
                  </div>
                </div>

                {/* Website */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                  <input
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 focus:border-transparent"
                    placeholder="https://example.com"
                  />
                </div>

                {/* Industry */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                  <input
                    name="industry"
                    value={formData.industry}
                    onChange={handleInputChange}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 focus:border-transparent"
                    placeholder="Software, FinTech, Marketing, etc."
                  />
                </div>

                {/* Company Size */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Size</label>
                  <select
                    name="size"
                    value={formData.size}
                    onChange={handleInputChange}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 focus:border-transparent bg-white"
                  >
                    <option value="">Select size</option>
                    <option value="1-10">1-10</option>
                    <option value="11-50">11-50</option>
                    <option value="51-200">51-200</option>
                    <option value="201-500">201-500</option>
                    <option value=">500">500+</option>
                  </select>
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MapPin className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 focus:border-transparent"
                      placeholder="Islamabad"
                    />
                  </div>
                </div>

                {/* Contact Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contact Name</label>
                  <input
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleInputChange}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>

                {/* Contact Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      name="contactEmail"
                      type="email"
                      value={formData.contactEmail}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 focus:border-transparent"
                      placeholder="hr@company.com"
                    />
                  </div>
                </div>

                {/* Contact Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      name="contactPhone"
                      value={formData.contactPhone}
                      onChange={handleInputChange}
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 focus:border-transparent"
                      placeholder="0343 1234567"
                    />
                  </div>
                </div>

                <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mt-2">
                  <p className="text-sm text-gray-500">Your details will be stored in your browser for 7 days.</p>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={clearRegistration}
                      className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
                    >
                      Reset
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-all"
                    >
                      Save & Continue
                    </button>
                  </div>
                </div>
              </form>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl border shadow-sm p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
         
                   
                    {formData.companyName && (
                      <p className="mt-1 text-xm text-gray-500">
                        Company: <span className="font-semibold text-gray-900">{formData.companyName}</span>
                      </p>
                      
                    )}
                     <p className="text-gray-600">Quick actions to get started</p>
                  </div>
                  <button onClick={clearRegistration} className="text-sm text-gray-600 hover:text-gray-900 underline">Edit details</button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  <button
                    onClick={() => navigate('/company/dashboard')}
                    className="w-full p-4 rounded-xl border hover:border-mint-500 hover:bg-mint-50 text-left flex items-center gap-3"
                  >
                    <BarChart3 className="w-5 h-5 text-mint-600" />
                    <span className="font-medium text-gray-900">Go to Dashboard</span>
                  </button>
                  <button
                    onClick={() => navigate('/company/post-job')}
                    className="w-full p-4 rounded-xl border hover:border-mint-500 hover:bg-mint-50 text-left flex items-center gap-3"
                  >
                    <FileText className="w-5 h-5 text-mint-600" />
                    <span className="font-medium text-gray-900">Post a Job</span>
                  </button>
                  <button
                    onClick={() => navigate('/company/post-task')}
                    className="w-full p-4 rounded-xl border hover:border-mint-500 hover:bg-mint-50 text-left flex items-center gap-3"
                  >
                    <Briefcase className="w-5 h-5 text-mint-600" />
                    <span className="font-medium text-gray-900">Post a Task</span>
                  </button>
                  <button
                    onClick={() => navigate('/companies/applicants')}
                    className="w-full p-4 rounded-xl border hover:border-mint-500 hover:bg-mint-50 text-left flex items-center gap-3"
                  >
                    <Users className="w-5 h-5 text-mint-600" />
                    <span className="font-medium text-gray-900">Manage Applicants</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Benefits Grid */}
      <div className="container mx-auto px-4 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Benefits for Your Business
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Streamline your hiring process and grow your team efficiently
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md p-4 sm:p-6 hover:shadow-lg transition-shadow"
            >
              <benefit.icon className="w-8 h-8 sm:w-10 sm:h-10 text-mint-600 mb-3 sm:mb-4" />
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 sm:mb-2">{benefit.title}</h3>
              <p className="text-sm sm:text-base text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-mint-600 to-mint-700 py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Build Your Dream Team?
            </h2>
            <p className="text-mint-100 mb-8 max-w-2xl mx-auto text-lg">
              Join 150+ companies already hiring top talent through GradMint
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  if (!saved) {
                    registerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  } else {
                    navigate('/company/post-job');
                  }
                }}
                className="px-8 py-4 bg-white text-mint-600 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 font-semibold inline-flex items-center justify-center gap-2"
              >
                <Briefcase className="w-5 h-5" />
                Post Your First Job
              </button>
              <button
                onClick={() => {
                  if (!saved) {
                    registerSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  } else {
                    navigate('/company/dashboard');
                  }
                }}
                className="px-8 py-4 bg-mint-800 text-white rounded-lg hover:bg-mint-900 transition-all font-semibold inline-flex items-center justify-center gap-2"
              >
                View Dashboard
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      {/* Subtle scroll suggestion buttons */}
      <ScrollButton />
    </div>
  );
};

export default CompanyHomeLanding;
