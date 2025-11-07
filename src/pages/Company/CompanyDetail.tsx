import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Globe, Users, Star, CheckCircle,
  DollarSign, Clock, Calendar, Heart, Share2,
  ArrowLeft, Briefcase, Send, X
} from 'lucide-react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { companiesData } from '../../data/companies';
import { tasksData, Task, Bid } from '../../data/tasks';
import ScrollButton from '../../components/ScrollButton';

interface JobRole {
  id: string;
  title: string;
  type: 'Internship' | 'Part-time' | 'Task-based' | 'Full-time';
  salary: string;
  duration: string;
  description: string;
  requirements: string[];
  postedDate: string;
  applicants: number;
}

interface Review {
  id: string;
  studentName: string;
  rating: number;
  comment: string;
  date: string;
  role: string;
}

const CompanyDetail: React.FC = () => {
  const navigate = useNavigate();
  const { companyId } = useParams();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'overview' | 'roles' | 'projects' | 'reviews'>('overview');
  const [isSaved, setIsSaved] = useState(false);
  const [showBidModal, setShowBidModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [bidAmount, setBidAmount] = useState('');
  const [bidDelivery, setBidDelivery] = useState('');
  const [bidProposal, setBidProposal] = useState('');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerRole, setReviewerRole] = useState('');
  const [reviewRating, setReviewRating] = useState<number>(0);
  const [reviewComment, setReviewComment] = useState('');

  const passedCompany: any = (location as any).state?.company || {};
  const datasetCompany: any = companiesData.find(c => String(c.id) === String(companyId)) || {};
  const company = {
    id: companyId,
    name: passedCompany.name || datasetCompany.name || 'TechVision Solutions',
    logo: passedCompany.logo || datasetCompany.logo || '',
    industry: passedCompany.industry || datasetCompany.industry || 'IT & Software',
    location: passedCompany.location || datasetCompany.location || 'Blue Area, Islamabad',
    rating: (passedCompany.rating ?? datasetCompany.rating) ?? 4.8,
    reviewCount: (passedCompany.reviewCount ?? datasetCompany.reviewCount) ?? 45,
    verified: (passedCompany.verified ?? datasetCompany.verified) ?? true,
    description: passedCompany.description || datasetCompany.description || 'TechVision Solutions is a leading software development company specializing in AI-powered solutions and cloud technologies. We work with startups and enterprises to build scalable, innovative products.',
    size: passedCompany.size || datasetCompany.size || '50-100 employees',
    founded: '2018',
    website: passedCompany.website || datasetCompany.website || 'https://techvision.com',
    address: passedCompany.address || datasetCompany.address || passedCompany.location || datasetCompany.location || 'Plot 23, Blue Area, Islamabad',
    email: passedCompany.email || datasetCompany.email || 'careers@techvision.com',
    phone: passedCompany.phone || datasetCompany.phone || '+92 51 1234567',
    benefits: passedCompany.benefits || datasetCompany.benefits || ['Health Insurance', 'Flexible Hours', 'Remote Work', 'Learning Budget', 'Gym Membership']
  };

  const handleApply = (role: JobRole) => {
    navigate(`/company/${companyId}/apply/${role.id}`, { state: { company, role } });
  };

  const getFollowed = (): string[] => {
    try { return JSON.parse(localStorage.getItem('followed_companies') || '[]'); } catch { return []; }
  };
  const [isFollowed, setIsFollowed] = useState(() => getFollowed().includes(String(company.id)));

  const toggleFollow = () => {
    const list = new Set(getFollowed());
    if (list.has(String(company.id))) {
      list.delete(String(company.id));
      setIsFollowed(false);
    } else {
      list.add(String(company.id));
      setIsFollowed(true);
    }
    localStorage.setItem('followed_companies', JSON.stringify(Array.from(list)));
  };

  const shareCompany = async () => {
    const url = `${window.location.origin}/company/${company.id}`;
    const title = `${company.name} • ${company.industry}`;
    const text = `Check out ${company.name} on Graduation Mint`;
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        alert('Link copied to clipboard');
      } else {
        prompt('Copy this link', url);
      }
    } catch {}
  };

  const openRoles: JobRole[] = [
    {
      id: 'ROLE001',
      title: 'React Developer Intern',
      type: 'Internship',
      salary: 'PKR 25,000 - 35,000/month',
      duration: '3 months',
      description: 'Join our frontend team to build modern web applications using React, TypeScript, and Tailwind CSS.',
      requirements: ['React basics', 'JavaScript ES6+', 'Git/GitHub', 'Problem-solving skills'],
      postedDate: '2024-11-01',
      applicants: 23
    },
    {
      id: 'ROLE002',
      title: 'UI/UX Designer',
      type: 'Full-time',
      salary: 'PKR 60,000 - 80,000/month',
      duration: 'Permanent',
      description: 'Design beautiful and intuitive user interfaces for our web and mobile applications.',
      requirements: ['Figma expertise', 'Portfolio required', 'User research experience', '2+ years experience'],
      postedDate: '2024-10-28',
      applicants: 15
    },
    {
      id: 'ROLE003',
      title: 'API Integration Task',
      type: 'Task-based',
      salary: 'PKR 8,000 - 12,000',
      duration: '1-2 weeks',
      description: 'Integrate third-party payment gateway APIs into our e-commerce platform.',
      requirements: ['REST API knowledge', 'Node.js/Express', 'Payment gateway experience'],
      postedDate: '2024-11-03',
      applicants: 8
    }
  ];

  const getStoredReviews = (): Review[] => {
    try {
      const raw = localStorage.getItem(`company_reviews_${companyId}`);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const initialSeedReviews: Review[] = [
    {
      id: 'REV001',
      studentName: 'Ahmed Hassan',
      rating: 5,
      comment:
        'Amazing learning experience! The team is supportive and the projects are challenging. Highly recommend for fresh graduates.',
      date: '2024-10-15',
      role: 'Frontend Intern',
    },
    {
      id: 'REV002',
      studentName: 'Sara Ali',
      rating: 4,
      comment:
        'Great company culture and good mentorship. The work-life balance could be better but overall a solid place to start your career.',
      date: '2024-09-20',
      role: 'UI Designer',
    },
    {
      id: 'REV003',
      studentName: 'Bilal Khan',
      rating: 5,
      comment:
        'Best decision I made! Got to work on real projects from day one. The payment was on time and the team treated me like a full member.',
      date: '2024-08-10',
      role: 'Backend Developer',
    },
  ];

  const [reviews, setReviews] = useState<Review[]>(() => {
    const stored = getStoredReviews();
    // Merge seed only once if no stored reviews exist
    return stored.length ? stored : initialSeedReviews;
  });

  const saveReviews = (items: Review[]) => {
    try {
      localStorage.setItem(`company_reviews_${companyId}`, JSON.stringify(items));
    } catch {}
  };

  const averageRating = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : (company.rating as number) || 0;

  const submitReview = () => {
    if (!reviewRating || !reviewComment.trim()) {
      alert('Please provide a rating and a comment.');
      return;
    }
    const newReview: Review = {
      id: `REV${Date.now()}`,
      studentName: reviewerName.trim() || 'Anonymous',
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: new Date().toISOString(),
      role: reviewerRole.trim() || 'Contributor',
    };
    const next = [newReview, ...reviews];
    setReviews(next);
    saveReviews(next);
    setShowReviewModal(false);
    setReviewerName('');
    setReviewerRole('');
    setReviewRating(0);
    setReviewComment('');
  };

  const OverviewTab = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* About */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">About Company</h3>
        <p className="text-gray-700 leading-relaxed">{company.description}</p>
      </div>

      {/* Company Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Company Details</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-gray-400" />
              <span className="text-gray-700">{company.size}</span>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-400" />
              <span className="text-gray-700">Founded in {company.founded}</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400" />
              <span className="text-gray-700">{company.address}</span>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-gray-400" />
              <a href={company.website} target="_blank" rel="noopener noreferrer" className="text-mint-600 hover:text-mint-700">
                {company.website}
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Benefits & Perks</h3>
          <div className="space-y-2">
            {company.benefits.map((benefit: string, index: number) => (
              <div key={index} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-mint-600" />
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Location</h3>
        <div className="w-full h-64 md:h-96 rounded-lg overflow-hidden border">
          <iframe
            title="company-location-map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(company.address || company.location)}&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </motion.div>
  );

  const RolesTab = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {openRoles.map((role) => (
        <div key={role.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{role.title}</h3>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className={`px-3 py-1 rounded-full font-medium ${
                  role.type === 'Internship' ? 'bg-blue-100 text-blue-700' :
                  role.type === 'Full-time' ? 'bg-green-100 text-green-700' :
                  role.type === 'Task-based' ? 'bg-purple-100 text-purple-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {role.type}
                </span>
                <div className="flex items-center gap-1 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span>{role.duration}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600">
                  <Users className="w-4 h-4" />
                  <span>{role.applicants} applicants</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => handleApply(role)}
              className="w-full sm:w-auto px-6 py-3 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-colors font-semibold"
            >
              Apply Now
            </button>
          </div>

          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-green-600" />
              <span className="font-semibold text-gray-900">{role.salary}</span>
            </div>
            <p className="text-gray-700">{role.description}</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Requirements:</h4>
            <div className="flex flex-wrap gap-2">
              {role.requirements.map((req, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                  {req}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t text-sm text-gray-500">
            Posted on {new Date(role.postedDate).toLocaleDateString()}
          </div>
        </div>
      ))}
    </motion.div>
  );

  const handleBidSubmit = () => {
    if (!bidAmount || !bidDelivery || !bidProposal || !selectedTask) {
      alert('Please fill all fields');
      return;
    }
    // In real app, submit to API
    const newBid: Bid = {
      id: `BID${Date.now()}`,
      taskId: selectedTask.id,
      userId: 'USER_CURRENT',
      userName: 'Your Name',
      amount: Number(bidAmount),
      deliveryTime: bidDelivery,
      proposal: bidProposal,
      submittedDate: new Date().toISOString(),
      status: 'pending'
    };
    console.log('Bid submitted:', newBid);
    alert('Bid submitted successfully! The company will review your proposal.');
    setShowBidModal(false);
    setBidAmount('');
    setBidDelivery('');
    setBidProposal('');
    setSelectedTask(null);
  };

  const ProjectsTab = () => {
    const companyTasks = tasksData.filter(t => t.companyId === companyId && t.status === 'open');

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        {companyTasks.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <Briefcase className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Active Projects</h3>
            <p className="text-gray-600">This company hasn't posted any projects yet</p>
          </div>
        ) : (
          companyTasks.map((task) => (
            <div key={task.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{task.title}</h3>
                  <p className="text-gray-700 mb-4">{task.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm mb-4">
                    <div className="flex items-center gap-1 text-green-600 font-semibold">
                      <DollarSign className="w-4 h-4" />
                      <span>PKR {task.budget.min.toLocaleString()} - {task.budget.max.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{task.duration}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>Deadline: {new Date(task.deadline).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{task.bidsCount} bids</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Required Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {task.skills.map((skill, index) => (
                        <span key={index} className="px-3 py-1 bg-mint-100 text-mint-700 rounded-full text-sm font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-4 border-t">
                <span className="text-sm text-gray-500">
                  Posted on {new Date(task.postedDate).toLocaleDateString()}
                </span>
                <button
                  onClick={() => {
                    setSelectedTask(task);
                    setShowBidModal(true);
                  }}
                  className="w-full sm:w-auto px-6 py-3 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-colors font-semibold flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Submit Bid
                </button>
              </div>
            </div>
          ))
        )}
      </motion.div>
    );
  };

  const ReviewsTab = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Rating Summary */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900 mb-2">{averageRating.toFixed(1)}</div>
            <div className="flex items-center gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${i < Math.round(averageRating) ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600">{reviews.length} reviews</p>
          </div>
          <div className="flex-1">
            <p className="text-gray-700 mb-4">
              Based on feedback from students who have worked or interned at {company.name}
            </p>
            <button
              onClick={() => setShowReviewModal(true)}
              className="px-4 py-2 border border-mint-600 text-mint-600 rounded-lg hover:bg-mint-50 transition-colors"
            >
              Write a Review
            </button>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
              <div>
                <h4 className="font-semibold text-gray-900">{review.studentName}</h4>
                <p className="text-sm text-gray-600">{review.role}</p>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
                  />
                ))}
              </div>
            </div>
            <p className="text-gray-700 mb-3">{review.comment}</p>
            <p className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <button
            onClick={() => navigate('/companies')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Companies</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 bg-gradient-to-br from-mint-500 to-mint-600 rounded-xl flex items-center justify-center text-white font-bold text-3xl">
                {company.name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{company.name}</h1>
                  {company.verified && (
                    <div className="flex items-center gap-1 px-3 py-1 bg-mint-100 text-mint-700 rounded-full text-sm font-medium">
                      <CheckCircle className="w-4 h-4" />
                      <span>Verified</span>
                    </div>
                  )}
                </div>
                <p className="text-gray-600 mb-2">{company.industry}</p>
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">{company.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold text-gray-900">{company.rating}</span>
                    <span className="text-gray-500">({company.reviewCount} reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2 sm:gap-3 flex-wrap md:justify-end">
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`p-3 rounded-lg border-2 transition-colors ${
                  isSaved
                    ? 'border-mint-600 bg-mint-50 text-mint-600'
                    : 'border-gray-300 hover:border-mint-600 text-gray-600'
                }`}
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-mint-600' : ''}`} />
              </button>
              <button onClick={shareCompany} className="p-3 border-2 border-gray-300 rounded-lg hover:border-mint-600 text-gray-600 transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <button
                onClick={toggleFollow}
                className={`w-full sm:w-auto px-6 py-3 rounded-lg transition-colors font-semibold ${isFollowed ? 'bg-mint-100 text-mint-700' : 'bg-mint-600 text-white hover:bg-mint-700'}`}
              >
                {isFollowed ? 'Following' : 'Follow Company'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex gap-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'roles', label: 'Open Roles' },
              { id: 'projects', label: 'Task Projects' },
              { id: 'reviews', label: 'Reviews' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-mint-600 text-mint-600 font-semibold'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && <OverviewTab />}
          {activeTab === 'roles' && <RolesTab />}
          {activeTab === 'projects' && <ProjectsTab />}
          {activeTab === 'reviews' && <ReviewsTab />}
        </AnimatePresence>
      </div>

      {/* Bid Submission Modal */}
      {showBidModal && selectedTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Submit Your Bid</h2>
              <button
                onClick={() => {
                  setShowBidModal(false);
                  setSelectedTask(null);
                  setBidAmount('');
                  setBidDelivery('');
                  setBidProposal('');
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Task Info */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-bold text-gray-900 mb-2">{selectedTask.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{selectedTask.description}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-green-600 font-semibold">
                    Budget: PKR {selectedTask.budget.min.toLocaleString()} - {selectedTask.budget.max.toLocaleString()}
                  </span>
                  <span className="text-gray-600">Duration: {selectedTask.duration}</span>
                </div>
              </div>

              {/* Bid Form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Bid Amount (PKR) *
                  </label>
                  <input
                    type="number"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    placeholder={`Between ${selectedTask.budget.min} - ${selectedTask.budget.max}`}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Delivery Time *
                  </label>
                  <input
                    type="text"
                    value={bidDelivery}
                    onChange={(e) => setBidDelivery(e.target.value)}
                    placeholder="e.g., 7 days, 2 weeks"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Proposal *
                  </label>
                  <textarea
                    value={bidProposal}
                    onChange={(e) => setBidProposal(e.target.value)}
                    placeholder="Describe your approach, experience, and why you're the best fit for this project..."
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Tip: Include relevant experience, portfolio links, and your approach to the project
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleBidSubmit}
                  className="flex-1 px-6 py-3 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-colors font-semibold flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Submit Bid
                </button>
                <button
                  onClick={() => {
                    setShowBidModal(false);
                    setSelectedTask(null);
                    setBidAmount('');
                    setBidDelivery('');
                    setBidProposal('');
                  }}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Review Submission Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-xl w-full"
          >
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Write a Review</h2>
              <button
                onClick={() => {
                  setShowReviewModal(false);
                  setReviewerName('');
                  setReviewerRole('');
                  setReviewRating(0);
                  setReviewComment('');
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                  <input
                    type="text"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="e.g., Ali Raza"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                  <input
                    type="text"
                    value={reviewerRole}
                    onChange={(e) => setReviewerRole(e.target.value)}
                    placeholder="e.g., Frontend Intern"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rating *</label>
                <div className="flex items-center gap-2">
                  {[1,2,3,4,5].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setReviewRating(r)}
                      className="p-1"
                    >
                      <Star className={`w-7 h-7 ${r <= reviewRating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Comment *</label>
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  rows={6}
                  placeholder="Share your experience working with this company..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={submitReview}
                  className="flex-1 px-6 py-3 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-colors font-semibold"
                >
                  Submit Review
                </button>
                <button
                  onClick={() => setShowReviewModal(false)}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
      <ScrollButton />
    </div>
  );
};

export default CompanyDetail;
