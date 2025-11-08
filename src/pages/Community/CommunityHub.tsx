import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  MessageSquare,
  Users,
  BookOpen,
  Briefcase,
  Building,
  Plus,
  Search,
  Filter,
  MessageCircle,
  Pin,
  Star,
  Calendar,
  Video,
  Phone,
  User,
  ThumbsUp,
  Eye,
  MoreHorizontal,
  CheckCircle,
  MapPin,
  DollarSign
} from 'lucide-react';
import BackButton from '../../components/BackButton';

interface ForumPost {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
    role: 'student' | 'mentor' | 'company' | 'admin';
    verified: boolean;
  };
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt?: string;
  likes: number;
  replies: number;
  views: number;
  isPinned: boolean;
  isSolved?: boolean;
}

interface Mentor {
  id: string;
  name: string;
  avatar?: string;
  title: string;
  company?: string;
  expertise: string[];
  rating: number;
  totalSessions: number;
  hourlyRate?: number;
  availability: 'available' | 'busy' | 'offline';
  location: string;
  languages: string[];
  bio: string;
  verified: boolean;
}

interface MentorshipSession {
  id: string;
  mentorId: string;
  mentorName: string;
  topic: string;
  date: string;
  time: string;
  duration: number;
  type: 'video' | 'audio' | 'chat';
  status: 'scheduled' | 'completed' | 'cancelled';
  price?: number;
}

const CommunityHub: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('forums');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);

  // Sample forum data
  const forumCategories = [
    { id: 'all', name: 'All Posts', icon: MessageSquare, count: 156 },
    { id: 'learning', name: 'Learning Help', icon: BookOpen, count: 45 },
    { id: 'interview', name: 'Interview Prep', icon: Users, count: 23 },
    { id: 'freelancing', name: 'Freelancing Tips', icon: Briefcase, count: 34 },
    { id: 'announcements', name: 'Announcements', icon: Building, count: 12 }
  ];

  const forumPosts: ForumPost[] = [
    {
      id: 'POST001',
      title: 'How to prepare for React developer interviews?',
      content: 'I have an interview next week for a React developer position. What are the most common questions and how should I prepare?',
      author: {
        name: 'Ahmed Hassan',
        role: 'student',
        verified: false
      },
      category: 'interview',
      tags: ['React', 'Interview', 'Frontend'],
      createdAt: '2024-03-20T10:30:00Z',
      likes: 15,
      replies: 8,
      views: 234,
      isPinned: false
    },
    {
      id: 'POST002',
      title: 'Best practices for freelancing as a fresh graduate',
      content: 'Just completed my degree and want to start freelancing. What are some tips for getting started and finding clients?',
      author: {
        name: 'Sara Ali',
        role: 'student',
        verified: true
      },
      category: 'freelancing',
      tags: ['Freelancing', 'Career', 'Tips'],
      createdAt: '2024-03-19T15:45:00Z',
      likes: 23,
      replies: 12,
      views: 456,
      isPinned: true,
      isSolved: true
    }
  ];

  const mentors: Mentor[] = [
    {
      id: 'MENTOR001',
      name: 'Dr. Hassan Ahmed',
      title: 'Senior Software Engineer',
      company: 'Microsoft',
      expertise: ['React', 'Node.js', 'System Design', 'Career Guidance'],
      rating: 4.9,
      totalSessions: 156,
      hourlyRate: 2500,
      availability: 'available',
      location: 'Islamabad',
      languages: ['English', 'Urdu'],
      bio: '10+ years experience in software development. Helped 100+ students transition to tech careers.',
      verified: true
    },
    {
      id: 'MENTOR002',
      name: 'Fatima Khan',
      title: 'UI/UX Design Lead',
      company: 'Careem',
      expertise: ['UI/UX Design', 'Figma', 'Design Systems', 'Portfolio Review'],
      rating: 4.8,
      totalSessions: 89,
      hourlyRate: 2000,
      availability: 'busy',
      location: 'Lahore',
      languages: ['English', 'Urdu'],
      bio: 'Design leader with 8 years experience. Specializes in helping designers build strong portfolios.',
      verified: true
    }
  ];

  const upcomingSessions: MentorshipSession[] = [
    {
      id: 'SESSION001',
      mentorId: 'MENTOR001',
      mentorName: 'Dr. Hassan Ahmed',
      topic: 'React Interview Preparation',
      date: '2024-03-25',
      time: '15:00',
      duration: 60,
      type: 'video',
      status: 'scheduled',
      price: 2500
    }
  ];

  const ForumsTab = () => (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {forumCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center justify-center sm:justify-start w-full px-4 py-2 rounded-lg transition-colors ${
              selectedCategory === category.id
                ? 'bg-mint-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50 border'
            }`}
          >
            <category.icon className="w-4 h-4 mr-2" />
            <span className="truncate">
              {category.name}
            </span>
            <span className={`ml-2 px-2 py-0.5 text-xs rounded-full whitespace-nowrap ${
              selectedCategory === category.id
                ? 'bg-white/20 text-white'
                : 'bg-gray-100 text-gray-600'
            }`}>
              {category.count}
            </span>
          </button>
        ))}
      </div>

      {/* Search and Actions */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search discussions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
          />
        </div>
        <div className="flex gap-3">
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </button>
          <button
            onClick={() => setShowNewPostModal(true)}
            className="bg-mint-600 text-white px-4 py-2 rounded-lg hover:bg-mint-700 flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Post
          </button>
        </div>
      </div>

      {/* Forum Posts */}
      <div className="space-y-4">
        {forumPosts.map((post) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{post.author.name}</h4>
                    {post.author.verified && (
                      <CheckCircle className="w-4 h-4 text-blue-500" />
                    )}
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      post.author.role === 'mentor' ? 'bg-purple-100 text-purple-700' :
                      post.author.role === 'company' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {post.author.role}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">
                    {new Date(post.createdAt).toLocaleDateString()} • {post.category}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {post.isPinned && <Pin className="w-4 h-4 text-mint-600" />}
                {post.isSolved && (
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                    Solved
                  </span>
                )}
                <button className="p-1 hover:bg-gray-100 rounded">
                  <MoreHorizontal className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>

            <h3 className="text-lg font-semibold mb-2 break-words">{post.title}</h3>
            <p className="text-gray-700 mb-4 break-words whitespace-normal">{post.content}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <span key={tag} className="px-2 py-1 bg-mint-100 text-mint-700 text-sm rounded">
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <button className="flex items-center hover:text-mint-600">
                  <ThumbsUp className="w-4 h-4 mr-1" />
                  {post.likes}
                </button>
                <button className="flex items-center hover:text-mint-600">
                  <MessageCircle className="w-4 h-4 mr-1" />
                  {post.replies}
                </button>
                <span className="flex items-center">
                  <Eye className="w-4 h-4 mr-1" />
                  {post.views}
                </span>
              </div>
              <button
                onClick={() => navigate(`/community/discussion/${post.id}`)}
                className="text-mint-600 hover:text-mint-700 text-sm font-medium"
              >
                View Discussion →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const MentorshipTab = () => (
    <div className="space-y-6">
      {/* Search Mentors */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search mentors by expertise..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
          />
        </div>
        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500">
          <option>All Expertise</option>
          <option>Frontend Development</option>
          <option>Backend Development</option>
          <option>UI/UX Design</option>
          <option>Career Guidance</option>
        </select>
      </div>

      {/* Upcoming Sessions */}
      {upcomingSessions.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Upcoming Sessions</h3>
          <div className="space-y-3">
            {upcomingSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-4 bg-mint-50 rounded-lg">
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 text-mint-600 mr-3" />
                  <div>
                    <p className="font-medium">{session.topic}</p>
                    <p className="text-sm text-gray-600">
                      with {session.mentorName} • {session.date} at {session.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="bg-mint-600 text-white px-4 py-2 rounded-lg hover:bg-mint-700 flex items-center">
                    <Video className="w-4 h-4 mr-2" />
                    Join
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available Mentors */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mentors.map((mentor) => (
          <motion.div
            key={mentor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                  <User className="w-6 h-6 text-gray-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">{mentor.name}</h4>
                    {mentor.verified && (
                      <CheckCircle className="w-4 h-4 text-blue-500" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{mentor.title}</p>
                  {mentor.company && (
                    <p className="text-sm text-gray-500">at {mentor.company}</p>
                  )}
                </div>
              </div>
              <span className={`w-3 h-3 rounded-full ${
                mentor.availability === 'available' ? 'bg-green-500' :
                mentor.availability === 'busy' ? 'bg-yellow-500' : 'bg-gray-400'
              }`} />
            </div>

            <div className="mb-4">
              <div className="flex items-center mb-2">
                <Star className="w-4 h-4 text-yellow-500 mr-1" />
                <span className="font-medium">{mentor.rating}</span>
                <span className="text-gray-500 text-sm ml-2">
                  ({mentor.totalSessions} sessions)
                </span>
              </div>
              <div className="flex items-center text-sm text-gray-600 mb-2">
                <MapPin className="w-4 h-4 mr-1" />
                {mentor.location}
              </div>
              {mentor.hourlyRate && (
                <div className="flex items-center text-sm text-gray-600">
                  <DollarSign className="w-4 h-4 mr-1" />
                  PKR {mentor.hourlyRate}/hour
                </div>
              )}
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-700 mb-3">{mentor.bio}</p>
              <div className="flex flex-wrap gap-1">
                {mentor.expertise.slice(0, 3).map((skill) => (
                  <span key={skill} className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded">
                    {skill}
                  </span>
                ))}
                {mentor.expertise.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                    +{mentor.expertise.length - 3} more
                  </span>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => navigate(`/community/mentor/${mentor.id}`)}
                className="flex-1 bg-mint-600 text-white py-2 rounded-lg hover:bg-mint-700 text-sm"
              >
                View Profile
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                Message
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <BackButton />
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Community Hub</h1>
            <p className="text-gray-600 mt-1">Connect, learn, and grow with fellow developers</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs sm:text-sm whitespace-nowrap">
              <Users className="w-4 h-4 mr-1" />
              1,234 members online
            </span>
            <span className="flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs sm:text-sm whitespace-nowrap">
              <Users className="w-4 h-4 mr-1" />
              1,234 members online
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6 border-b mb-6">
          <button
            onClick={() => setActiveTab('forums')}
            className={`pb-3 px-1 border-b-2 transition-colors ${
              activeTab === 'forums'
                ? 'border-mint-600 text-mint-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Forums & Discussions
          </button>
          <button
            onClick={() => setActiveTab('mentorship')}
            className={`pb-3 px-1 border-b-2 transition-colors ${
              activeTab === 'mentorship'
                ? 'border-mint-600 text-mint-600'
                : 'border-transparent text-gray-600 hover:text-gray-800'
            }`}
          >
            Mentorship
          </button>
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
            {activeTab === 'forums' && <ForumsTab />}
            {activeTab === 'mentorship' && <MentorshipTab />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* New Post Modal */}
      <AnimatePresence>
        {showNewPostModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowNewPostModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xl font-semibold mb-4">Create New Post</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500">
                    <option>Learning Help</option>
                    <option>Interview Prep</option>
                    <option>Freelancing Tips</option>
                    <option>General Discussion</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    placeholder="What's your question or topic?"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                  <textarea
                    rows={6}
                    placeholder="Describe your question or share your thoughts..."
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                  <input
                    type="text"
                    placeholder="Add tags separated by commas (e.g., React, JavaScript, Career)"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setShowNewPostModal(false)}
                    className="flex-1 bg-mint-600 text-white py-3 rounded-lg hover:bg-mint-700"
                  >
                    Post Discussion
                  </button>
                  <button
                    onClick={() => setShowNewPostModal(false)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mentor Booking Modal */}
      <AnimatePresence>
        {selectedMentor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedMentor(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-xl p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xl font-semibold mb-4">Book Session with {selectedMentor.name}</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Session Topic</label>
                  <input
                    type="text"
                    placeholder="What would you like to discuss?"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                  <input
                    type="date"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Session Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button className="p-3 border rounded-lg hover:bg-mint-50 hover:border-mint-300 flex flex-col items-center">
                      <Video className="w-5 h-5 mb-1" />
                      <span className="text-xs">Video</span>
                    </button>
                    <button className="p-3 border rounded-lg hover:bg-mint-50 hover:border-mint-300 flex flex-col items-center">
                      <Phone className="w-5 h-5 mb-1" />
                      <span className="text-xs">Audio</span>
                    </button>
                    <button className="p-3 border rounded-lg hover:bg-mint-50 hover:border-mint-300 flex flex-col items-center">
                      <MessageSquare className="w-5 h-5 mb-1" />
                      <span className="text-xs">Chat</span>
                    </button>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Session Duration:</span>
                    <span>60 minutes</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Hourly Rate:</span>
                    <span>PKR {selectedMentor.hourlyRate}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span>Total:</span>
                    <span>PKR {selectedMentor.hourlyRate}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedMentor(null)}
                    className="flex-1 bg-mint-600 text-white py-3 rounded-lg hover:bg-mint-700"
                  >
                    Book Session
                  </button>
                  <button
                    onClick={() => setSelectedMentor(null)}
                    className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CommunityHub;
