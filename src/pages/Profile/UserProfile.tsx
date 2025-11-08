import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  BookOpen,
  Award,
  Download,
  Eye,
  Edit3,
  Settings,
  CheckCircle,
  Play,
  DollarSign,
  Camera,
  Plus,
  Trash2,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../../components/BackButton';

interface UserData {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  profession: string;
  joinDate: string;
  avatar?: string;
  bio?: string;
}

interface PurchasedCourse {
  courseId: number;
  title: string;
  purchaseDate: string;
  price: number;
  paymentMethod: string;
  status: 'completed' | 'in-progress' | 'not-started';
  progress: number;
  completionDate?: string;
  certificateId?: string;
}

interface Certificate {
  id: string;
  courseTitle: string;
  issueDate: string;
  verificationId: string;
  downloadUrl: string;
}

interface EarningRecord {
  id: string;
  source: string;
  amount: number;
  date: string;
  type: 'course-completion' | 'referral' | 'task' | 'bonus';
}

const UserProfile: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const userKey = (user as any)?.id || (user as any)?.email || 'anon';
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'certificates' | 'earnings' | 'settings'>('overview');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [purchasedCourses, setPurchasedCourses] = useState<PurchasedCourse[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [earnings, setEarnings] = useState<EarningRecord[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [showAddCourseModal, setShowAddCourseModal] = useState(false);
  const [newCourse, setNewCourse] = useState<{ title: string; price: number; paymentMethod: string; purchaseDate: string }>({
    title: '',
    price: 0,
    paymentMethod: 'Card',
    purchaseDate: ''
  });
  const [viewCertificate, setViewCertificate] = useState<Certificate | null>(null);

  useEffect(() => {
    // Load user data from localStorage (in real app, fetch from API)
    const storedUserData = localStorage.getItem('userData');
    if (storedUserData) {
      setUserData(JSON.parse(storedUserData));
    } else {
      // Default user data
      const defaultUser: UserData = {
        id: '1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+92 343 19644996',
        location: 'Karachi, Pakistan',
        profession: 'Software Developer',
        joinDate: '2024-01-15',
        bio: 'Passionate about learning new technologies and building innovative solutions.'
      };
      setUserData(defaultUser);
      localStorage.setItem('userData', JSON.stringify(defaultUser));
    }

    const perUserKey = `purchasedCourses_${userKey}`;
    const perUserCourses = localStorage.getItem(perUserKey);
    if (perUserCourses) {
      setPurchasedCourses(JSON.parse(perUserCourses));
    } else {
      const last = localStorage.getItem('lastPurchaseUser');
      if (last && last === String(userKey)) {
        const legacy = localStorage.getItem('purchasedCourses');
        if (legacy) setPurchasedCourses(JSON.parse(legacy));
      }
    }

    // Load certificates
    const storedCertificates = localStorage.getItem('userCertificates');
    if (storedCertificates) {
      setCertificates(JSON.parse(storedCertificates));
    }

    // Load earnings
    const storedEarnings = localStorage.getItem('userEarnings');
    if (storedEarnings) {
      setEarnings(JSON.parse(storedEarnings));
    } else {
      // Sample earnings data
      const sampleEarnings: EarningRecord[] = [
        {
          id: '1',
          source: 'React Fundamentals Completion',
          amount: 1000,
          date: '2024-10-15',
          type: 'course-completion'
        },
        {
          id: '2',
          source: 'Friend Referral Bonus',
          amount: 500,
          date: '2024-10-10',
          type: 'referral'
        }
      ];
      setEarnings(sampleEarnings);
      localStorage.setItem('userEarnings', JSON.stringify(sampleEarnings));
    }
  }, [userKey]);

  const saveUser = (next: UserData) => {
    setUserData(next);
    try { localStorage.setItem('userData', JSON.stringify(next)); } catch {}
  };

  const handleAvatarClick = () => avatarInputRef.current?.click();
  const handleAvatarSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !userData) return;
    const url = URL.createObjectURL(file);
    saveUser({ ...userData, avatar: url });
    e.currentTarget.value = '';
  };

  const totalEarnings = earnings.reduce((sum, earning) => sum + earning.amount, 0);
  const completedCourses = purchasedCourses.filter(course => course.status === 'completed').length;

  const saveCourses = (list: PurchasedCourse[]) => {
    setPurchasedCourses(list);
    try { localStorage.setItem(`purchasedCourses_${userKey}`, JSON.stringify(list)); } catch {}
  };

  const handleAddCourse = () => {
    if (!newCourse.title.trim() || !newCourse.purchaseDate) return;
    const courseId = Date.now();
    const course: PurchasedCourse = {
      courseId,
      title: newCourse.title.trim(),
      purchaseDate: new Date(newCourse.purchaseDate).toISOString(),
      price: Number(newCourse.price) || 0,
      paymentMethod: newCourse.paymentMethod || 'Card',
      status: 'not-started',
      progress: 0
    };
    const next = [course, ...purchasedCourses];
    saveCourses(next);
    setShowAddCourseModal(false);
    setNewCourse({ title: '', price: 0, paymentMethod: 'Card', purchaseDate: '' });
  };

  const handleDeleteCourse = (id: number) => {
    const next = purchasedCourses.filter(c => c.courseId !== id);
    saveCourses(next);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'certificates', label: 'Certificates', icon: Award },
    { id: 'earnings', label: 'Earnings', icon: DollarSign },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-white"
        >
          <BookOpen className="w-8 h-8 mb-3" />
          <h3 className="text-2xl font-bold">{purchasedCourses.length}</h3>
          <p className="text-blue-100">Total Courses</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl text-white"
        >
          <CheckCircle className="w-8 h-8 mb-3" />
          <h3 className="text-2xl font-bold">{completedCourses}</h3>
          <p className="text-green-100">Completed</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-6 rounded-2xl text-white"
        >
          <Award className="w-8 h-8 mb-3" />
          <h3 className="text-2xl font-bold">{certificates.length}</h3>
          <p className="text-yellow-100">Certificates</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="bg-gradient-to-br from-mint-500 to-mint-600 p-6 rounded-2xl text-white"
        >
          <DollarSign className="w-8 h-8 mb-3" />
          <h3 className="text-2xl font-bold">PKR {totalEarnings.toLocaleString()}</h3>
          <p className="text-mint-100">Total Earnings</p>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {purchasedCourses.slice(0, 3).map((course, index) => (
            <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-mint-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-mint-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{course.title}</h4>
                <p className="text-sm text-gray-600">
                  Purchased on {new Date(course.purchaseDate).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  course.status === 'completed' ? 'bg-green-100 text-green-700' :
                  course.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {course.status.replace('-', ' ')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCourses = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900">My Courses</h3>
        <div className="flex flex-wrap items-center gap-2 mt-1 sm:mt-0">
          <button
            onClick={() => setShowAddCourseModal(true)}
            className="px-3 py-2 sm:px-4 sm:py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Course
          </button>
          <button
            onClick={() => navigate('/courses')}
            className="bg-mint-600 text-white px-3 py-2 sm:px-4 sm:py-2 text-sm rounded-lg hover:bg-mint-700 transition-colors"
          >
            Browse More Courses
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {purchasedCourses.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No courses yet</h3>
            <p className="text-gray-500 mb-6">Start your learning journey by purchasing a course</p>
            <button
              onClick={() => navigate('/courses')}
              className="bg-mint-600 text-white px-6 py-3 rounded-lg hover:bg-mint-700 transition-colors"
            >
              Browse Courses
            </button>
          </div>
        ) : (
          purchasedCourses.map((course, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="h-40 sm:h-48 bg-gradient-to-br from-mint-400 to-blue-500 p-6 text-white relative">
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    course.status === 'completed' ? 'bg-green-500' :
                    course.status === 'in-progress' ? 'bg-blue-500' :
                    'bg-gray-500'
                  }`}>
                    {course.status.replace('-', ' ')}
                  </span>
                </div>
                <div className="absolute bottom-4 left-6">
                  <div className="w-full bg-white/20 rounded-full h-2 mb-2">
                    <div
                      className="bg-white h-2 rounded-full transition-all duration-300"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <span className="text-sm">{course.progress}% Complete</span>
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-lg font-bold text-gray-900 mb-2">{course.title}</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Purchased: {new Date(course.purchaseDate).toLocaleDateString()}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => navigate(`/course-detail/${course.courseId}`)}
                    className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                  <button
                    onClick={() => navigate(`/courses/${course.courseId}/lesson/1`)}
                    className="flex-1 bg-mint-600 text-white py-2 rounded-lg hover:bg-mint-700 transition-colors flex items-center justify-center gap-2 text-sm"
                  >
                    <Play className="w-4 h-4" />
                    {course.status === 'not-started' ? 'Start' : 'Continue'}
                  </button>
                  <button
                    onClick={() => handleDeleteCourse(course.courseId)}
                    className="px-3 py-2 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center"
                    title="Delete course"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  {course.status === 'completed' && course.certificateId && (
                    <button
                      onClick={() => navigate(`/certificates/${course.certificateId}`)}
                      className="px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Award className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );

  const renderCertificates = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-gray-900">My Certificates</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certificates.map((certificate, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -5 }}
            className="bg-gradient-to-br from-mint-500 to-blue-600 p-6 rounded-2xl text-white shadow-lg"
          >
            <Award className="w-12 h-12 mb-4" />
            <h4 className="text-xl font-bold mb-2">{certificate.courseTitle}</h4>
            <p className="text-mint-100 mb-4">
              Issued: {new Date(certificate.issueDate).toLocaleDateString()}
            </p>
            <p className="text-sm text-mint-100 mb-6">
              Verification ID: {certificate.verificationId}
            </p>
            
            <div className="flex gap-2">
              <button
                onClick={() => window.open(certificate.downloadUrl, '_blank')}
                className="flex-1 bg-white text-mint-600 py-2 rounded-lg hover:bg-mint-50 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
              <button
                onClick={() => setViewCertificate(certificate)}
                className="px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors"
              >
                <Eye className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {certificates.length === 0 && (
        <div className="text-center py-12">
          <Award className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No certificates yet</h3>
          <p className="text-gray-500">Complete courses to earn certificates</p>
        </div>
      )}
    </div>
  );

  const renderEarnings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-900">Earnings History</h3>
        <div className="text-right">
          <p className="text-sm text-gray-600">Total Earnings</p>
          <p className="text-2xl font-bold text-mint-600">PKR {totalEarnings.toLocaleString()}</p>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="divide-y">
          {earnings.length === 0 && (
            <div className="text-center text-gray-500 py-8">No earnings yet</div>
          )}
          {earnings.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-gray-900">{item.source}</p>
                <p className="text-sm text-gray-500">{new Date(item.date).toLocaleDateString()} • {item.type.replace('-', ' ')}</p>
              </div>
              <div className="text-right font-semibold text-mint-600">PKR {item.amount.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-gray-900">Account Settings</h3>
      
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-lg font-semibold text-gray-900">Profile Information</h4>
          <button
            onClick={() => {
              if (isEditing && userData) {
                saveUser(userData);
              }
              setIsEditing(!isEditing);
            }}
            className="flex items-center gap-2 text-mint-600 hover:text-mint-700"
          >
            <Edit3 className="w-4 h-4" />
            {isEditing ? 'Save' : 'Edit'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input
              type="text"
              value={userData?.name || ''}
              disabled={!isEditing}
              onChange={(e) => userData && setUserData({ ...userData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 disabled:bg-gray-50"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={userData?.email || ''}
              disabled={!isEditing}
              onChange={(e) => userData && setUserData({ ...userData, email: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 disabled:bg-gray-50"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
            <input
              type="tel"
              value={userData?.phone || ''}
              disabled={!isEditing}
              onChange={(e) => userData && setUserData({ ...userData, phone: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 disabled:bg-gray-50"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input
              type="text"
              value={userData?.location || ''}
              disabled={!isEditing}
              onChange={(e) => userData && setUserData({ ...userData, location: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 disabled:bg-gray-50"
            />
          </div>
        </div>
      </div>
    </div>
  );

  if (!userData) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-8">
      <div className="container mx-auto px-3 sm:px-4 max-w-7xl">
        <BackButton fallbackPath="/learning" />
        
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 mb-6 sm:mb-8 overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full border-4 border-white bg-gradient-to-br from-mint-500 to-blue-600 overflow-hidden flex items-center justify-center text-white text-2xl font-bold">
                {userData.avatar ? (
                  <img src={userData.avatar} alt={userData.name} className="w-full h-full object-cover" />
                ) : (
                  userData.name.charAt(0)
                )}
              </div>
              <button
                onClick={handleAvatarClick}
                className="absolute bottom-0 right-0 p-2 bg-mint-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Camera className="w-4 h-4" />
              </button>
              <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarSelected} />
            </div>
            <div className="flex-1 w-full">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{userData.name}</h1>
              <p className="text-gray-600 mb-1">{userData.profession}</p>
              <p className="text-sm text-gray-500">Member since {new Date(userData.joinDate).toLocaleDateString()}</p>
            </div>
            <div className="w-full sm:w-auto sm:text-right mt-3 sm:mt-0">
              <p className="text-sm text-gray-600">Learning Progress</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-full sm:w-32 bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-mint-600 h-2 rounded-full"
                    style={{ width: `${(completedCourses / Math.max(purchasedCourses.length, 1)) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {Math.round((completedCourses / Math.max(purchasedCourses.length, 1)) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-2xl shadow-lg mb-6 sm:mb-8">
          <div className="flex overflow-x-auto px-2 sm:px-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'text-mint-600 border-b-2 border-mint-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'courses' && renderCourses()}
            {activeTab === 'certificates' && renderCertificates()}
            {activeTab === 'earnings' && renderEarnings()}
            {activeTab === 'settings' && renderSettings()}
          </motion.div>
        </AnimatePresence>
        {showAddCourseModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full">
              <div className="flex items-center justify-between p-6 border-b">
                <h3 className="text-xl font-bold text-gray-900">Add Course</h3>
                <button onClick={() => setShowAddCourseModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    value={newCourse.title}
                    onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purchase Date</label>
                    <input
                      type="date"
                      value={newCourse.purchaseDate}
                      onChange={(e) => setNewCourse({ ...newCourse, purchaseDate: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price (PKR)</label>
                    <input
                      type="number"
                      value={newCourse.price}
                      onChange={(e) => setNewCourse({ ...newCourse, price: Number(e.target.value) })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                  <select
                    value={newCourse.paymentMethod}
                    onChange={(e) => setNewCourse({ ...newCourse, paymentMethod: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  >
                    <option>Card</option>
                    <option>JazzCash</option>
                    <option>EasyPaisa</option>
                    <option>Bank Transfer</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={handleAddCourse} className="flex-1 bg-mint-600 text-white py-3 rounded-lg hover:bg-mint-700">Add</button>
                  <button onClick={() => setShowAddCourseModal(false)} className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {viewCertificate && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full">
              <div className="flex items-center justify-between p-6 border-b">
                <h3 className="text-xl font-bold text-gray-900">Certificate Details</h3>
                <button onClick={() => setViewCertificate(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-3">
                <div className="text-lg font-semibold text-gray-900">{viewCertificate.courseTitle}</div>
                <div className="text-sm text-gray-600">Issued: {new Date(viewCertificate.issueDate).toLocaleDateString()}</div>
                <div className="text-sm text-gray-600">Verification ID: {viewCertificate.verificationId}</div>
                <div className="pt-4 flex gap-3">
                  <button onClick={() => window.open(viewCertificate.downloadUrl, '_blank')} className="flex-1 bg-mint-600 text-white py-3 rounded-lg hover:bg-mint-700">Download</button>
                  <button onClick={() => setViewCertificate(null)} className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">Close</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
