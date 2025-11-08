import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Star, MapPin, CheckCircle,
  Video, Phone, MessageSquare, Award, GraduationCap,
  Briefcase, Languages, X, CreditCard
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { mentorsData } from '../../data/community';

const MentorshipDetail: React.FC = () => {
  const navigate = useNavigate();
  const { mentorId } = useParams();
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [bookingData, setBookingData] = useState({
    topic: '',
    description: '',
    date: '',
    time: '',
    duration: 60,
    sessionType: 'video' as 'video' | 'audio' | 'chat'
  });

  const mentor = mentorsData.find(m => m.id === mentorId);

  if (!mentor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Mentor not found</h2>
          <button
            onClick={() => navigate('/community/mentorship')}
            className="text-mint-600 hover:text-mint-700"
          >
            ← Back to Mentorship
          </button>
        </div>
      </div>
    );
  }

  const handleBookSession = () => {
    if (!bookingData.topic || !bookingData.date || !bookingData.time) {
      alert('Please fill all required fields');
      return;
    }
    setShowBookingModal(false);
    setShowPaymentModal(true);
  };

  const handlePayment = () => {
    // In real app, integrate payment gateway
    alert('Payment successful! Your session has been booked. You will receive a confirmation email with the meeting link.');
    setShowPaymentModal(false);
    navigate('/community/mentorship');
  };

  const totalPrice = (mentor.hourlyRate * bookingData.duration) / 60;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Back Button */}
        <button
          onClick={() => navigate('/community/mentorship')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Mentors</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Mentor Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-6">
                <div className="w-16 h-16 sm:w-24 sm:h-24 bg-gradient-to-br from-mint-500 to-mint-600 rounded-full flex items-center justify-center text-white text-2xl sm:text-3xl font-bold">
                  {mentor.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 break-words">{mentor.name}</h1>
                    {mentor.verified && (
                      <CheckCircle className="w-6 h-6 text-blue-500" />
                    )}
                  </div>
                  <p className="text-lg sm:text-xl text-gray-700 mb-1 break-words">{mentor.title}</p>
                  {mentor.company && (
                    <p className="text-gray-600 mb-3 break-words">at {mentor.company}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                      <span className="font-semibold">{mentor.rating}</span>
                      <span className="text-gray-500">({mentor.reviewCount} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-600">
                      <Briefcase className="w-4 h-4" />
                      <span>{mentor.totalSessions} sessions</span>
                    </div>
                    <span className={`w-3 h-3 rounded-full ${
                      mentor.availability === 'available' ? 'bg-green-500' :
                      mentor.availability === 'busy' ? 'bg-yellow-500' : 'bg-gray-400'
                    }`} />
                    <span className="text-sm text-gray-600 capitalize">{mentor.availability}</span>
                  </div>
                </div>
              </div>

              {/* About */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">About</h3>
                <p className="text-gray-700 leading-relaxed break-words whitespace-normal">{mentor.bio}</p>
              </div>

              {/* Expertise */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {mentor.expertise.map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 md:grid-cols-2 gap-3 sm:gap-4 mb-6">
                <div className="flex items-center gap-2 sm:gap-3 text-gray-700">
                  <GraduationCap className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Education</p>
                    <p className="font-medium break-words">{mentor.education}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-gray-700">
                  <Briefcase className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Experience</p>
                    <p className="font-medium">{mentor.yearsOfExperience} years</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-gray-700">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="font-medium break-words">{mentor.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-gray-700">
                  <Languages className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Languages</p>
                    <p className="font-medium break-words">{mentor.languages.join(', ')}</p>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Achievements</h3>
                <div className="space-y-2">
                  {mentor.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <Award className="w-5 h-5 text-mint-600 mt-0.5" />
                      <p className="text-gray-700">{achievement}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg p-6 sticky top-8"
            >
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600">Hourly Rate</span>
                  <span className="text-2xl font-bold text-gray-900">
                    PKR {mentor.hourlyRate.toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={() => setShowBookingModal(true)}
                  disabled={mentor.availability !== 'available'}
                  className="w-full bg-mint-600 text-white py-3 rounded-lg hover:bg-mint-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                >
                  {mentor.availability === 'available' ? 'Book a Session' : 'Currently Unavailable'}
                </button>
              </div>

              <div className="border-t pt-6">
                <h4 className="font-semibold text-gray-900 mb-4">Session Options</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Video className="w-5 h-5 text-mint-600" />
                    <div>
                      <p className="font-medium text-sm">Video Call</p>
                      <p className="text-xs text-gray-500">Face-to-face mentoring</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Phone className="w-5 h-5 text-mint-600" />
                    <div>
                      <p className="font-medium text-sm">Audio Call</p>
                      <p className="text-xs text-gray-500">Voice-only session</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <MessageSquare className="w-5 h-5 text-mint-600" />
                    <div>
                      <p className="font-medium text-sm">Chat Session</p>
                      <p className="text-xs text-gray-500">Text-based guidance</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t mt-6 pt-6">
                <button className="w-full flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <MessageSquare className="w-5 h-5" />
                  Send Message
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Book Session with {mentor.name}</h2>
              <button
                onClick={() => setShowBookingModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Session Topic *
                </label>
                <input
                  type="text"
                  value={bookingData.topic}
                  onChange={(e) => setBookingData({ ...bookingData, topic: e.target.value })}
                  placeholder="e.g., React Interview Preparation"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={bookingData.description}
                  onChange={(e) => setBookingData({ ...bookingData, description: e.target.value })}
                  placeholder="Describe what you'd like to discuss..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    value={bookingData.date}
                    onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Time *
                  </label>
                  <input
                    type="time"
                    value={bookingData.time}
                    onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Session Duration
                </label>
                <select
                  value={bookingData.duration}
                  onChange={(e) => setBookingData({ ...bookingData, duration: Number(e.target.value) })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                >
                  <option value={30}>30 minutes</option>
                  <option value={60}>60 minutes</option>
                  <option value={90}>90 minutes</option>
                  <option value={120}>120 minutes</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Session Type *
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['video', 'audio', 'chat'] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setBookingData({ ...bookingData, sessionType: type })}
                      className={`p-4 border-2 rounded-lg flex flex-col items-center gap-2 transition-colors ${
                        bookingData.sessionType === type
                          ? 'border-mint-600 bg-mint-50'
                          : 'border-gray-200 hover:border-mint-300'
                      }`}
                    >
                      {type === 'video' && <Video className="w-6 h-6" />}
                      {type === 'audio' && <Phone className="w-6 h-6" />}
                      {type === 'chat' && <MessageSquare className="w-6 h-6" />}
                      <span className="text-sm font-medium capitalize">{type}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Duration:</span>
                  <span className="font-medium">{bookingData.duration} minutes</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Hourly Rate:</span>
                  <span className="font-medium">PKR {mentor.hourlyRate.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Total:</span>
                  <span className="text-mint-600">PKR {totalPrice.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleBookSession}
                  className="flex-1 px-6 py-3 bg-mint-600 text-white rounded-lg hover:bg-mint-700 font-semibold"
                >
                  Proceed to Payment
                </button>
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full"
          >
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Payment</h2>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="bg-mint-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Session Summary</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Mentor:</span>
                    <span className="font-medium">{mentor.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Topic:</span>
                    <span className="font-medium">{bookingData.topic}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date & Time:</span>
                    <span className="font-medium">{bookingData.date} at {bookingData.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">{bookingData.duration} minutes</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="font-semibold">Total Amount:</span>
                    <span className="font-bold text-mint-600">PKR {totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CVV
                  </label>
                  <input
                    type="text"
                    placeholder="123"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handlePayment}
                  className="flex-1 px-6 py-3 bg-mint-600 text-white rounded-lg hover:bg-mint-700 font-semibold flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-5 h-5" />
                  Pay PKR {totalPrice.toLocaleString()}
                </button>
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-semibold"
                >
                  Cancel
                </button>
              </div>

              <p className="text-xs text-gray-500 text-center">
                Your payment is secure and encrypted. You'll receive a confirmation email with the meeting link.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default MentorshipDetail;
