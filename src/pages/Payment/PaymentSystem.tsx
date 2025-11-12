import React, { useState, useLayoutEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CreditCard,
  Shield,
  CheckCircle,
  ArrowLeft,
  Lock,
  Smartphone,
  Building,
  Wallet,
  Clock,
  Star,
  Users
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

interface Course {
  id: number;
  title: string;
  price: number;
  originalPrice?: number;
  duration: string;
  students: number;
  rating: number;
  instructor: string;
  description: string;
  features: string[];
}

interface PaymentMethod {
  id: string;
  name: string;
  icon: any;
  description: string;
  processingTime: string;
}

const PaymentSystem: React.FC = () => {
  const { user } = useAuth();
  const userKey = (user as any)?.id || (user as any)?.email || 'anon';
  const navigate = useNavigate();
  const { courseId } = useParams();
  
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    email: '',
    phone: ''
  });

  // Always start at the top on mount and whenever we switch to the success view
  useLayoutEffect(() => {
    const scrollTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    scrollTop();
    const raf = requestAnimationFrame(scrollTop);
    const t = setTimeout(scrollTop, 100);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); };
  }, [paymentComplete]);

  // Sample course data (in real app, fetch from API)
  const course: Course = {
    id: parseInt(courseId || '1'),
    title: 'React Fundamentals',
    price: 4999,
    originalPrice: 7999,
    duration: '8 hours',
    students: 1234,
    rating: 4.8,
    instructor: 'Ahmed Khan',
    description: 'Master the basics of React including components, hooks, and state management.',
    features: [
      'Lifetime access to course content',
      'Certificate of completion',
      'Direct instructor support',
      '30-day money-back guarantee',
      'Mobile and desktop access',
      'Downloadable resources'
    ]
  };

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: CreditCard,
      description: 'Visa, Mastercard, American Express',
      processingTime: 'Instant'
    },
    {
      id: 'jazzcash',
      name: 'JazzCash',
      icon: Smartphone,
      description: 'Mobile wallet payment',
      processingTime: '1-2 minutes'
    },
    {
      id: 'easypaisa',
      name: 'EasyPaisa',
      icon: Wallet,
      description: 'Mobile wallet payment',
      processingTime: '1-2 minutes'
    },
    {
      id: 'bank',
      name: 'Bank Transfer',
      icon: Building,
      description: 'Direct bank transfer',
      processingTime: '2-24 hours'
    }
  ];

  const handlePayment = async () => {
    if (!selectedPaymentMethod) {
      alert('Please select a payment method');
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentComplete(true);
      
      // Add course to enrolled courses (per-user)
      const enrolledKey = `enrolledCourses_${userKey}`;
      const enrolledCourses = JSON.parse(localStorage.getItem(enrolledKey) || '[]');
      const courseIdNum = parseInt(courseId || '1');
      if (!enrolledCourses.includes(courseIdNum)) {
        enrolledCourses.push(courseIdNum);
        localStorage.setItem(enrolledKey, JSON.stringify(enrolledCourses));
      }
      
      // Store purchase in localStorage per-user (in real app, save to database)
      const purchasedKey = `purchasedCourses_${userKey}`;
      const purchasedCourses = JSON.parse(localStorage.getItem(purchasedKey) || '[]');
      const newPurchase = {
        courseId: course.id,
        title: course.title,
        purchaseDate: new Date().toISOString(),
        price: course.price,
        paymentMethod: selectedPaymentMethod,
        status: 'completed'
      };
      purchasedCourses.push(newPurchase);
      localStorage.setItem(purchasedKey, JSON.stringify(purchasedCourses));
      // Track last purchaser for safe legacy handling
      try { localStorage.setItem('lastPurchaseUser', String(userKey)); } catch {}
      
    }, 3000);
  };

  if (paymentComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-mint-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-12 h-12 text-white" />
          </motion.div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Payment Successful!</h2>
          <p className="text-gray-600 mb-6">
            You now have access to <strong>{course.title}</strong>
          </p>
          
          <div className="space-y-3 mb-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/courses/${course.id}/lesson/1`)}
              className="w-full bg-mint-600 text-white py-3 rounded-xl font-semibold hover:bg-mint-700 transition-colors"
            >
              Start Learning Now
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/profile')}
              className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
            >
              View My Courses
            </motion.button>
          </div>
          
          <p className="text-sm text-gray-500">
            Receipt sent to your email. Certificate will be available upon course completion.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors mr-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Complete Your Purchase</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Course Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h3>
              
              <div className="border-b pb-4 mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">{course.title}</h4>
                <p className="text-sm text-gray-600 mb-3">{course.description}</p>
                
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {course.duration}
                  </span>
                  <span className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {course.students.toLocaleString()}
                  </span>
                  <span className="flex items-center">
                    <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                    {course.rating}
                  </span>
                </div>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span>Course Price:</span>
                  <div className="text-right">
                    {course.originalPrice && (
                      <span className="text-sm text-gray-500 line-through mr-2">
                        PKR {course.originalPrice.toLocaleString()}
                      </span>
                    )}
                    <span className="font-semibold">PKR {course.price.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-3">
                  <span>Total:</span>
                  <span>PKR {course.price.toLocaleString()}</span>
                </div>
              </div>

              {/* Course Features */}
              <div className="space-y-2">
                <h5 className="font-semibold text-gray-900">What's included:</h5>
                {course.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Payment Method</h3>
              
              {/* Payment Methods */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {paymentMethods.map((method) => (
                  <motion.div
                    key={method.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedPaymentMethod(method.id)}
                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                      selectedPaymentMethod === method.id
                        ? 'border-mint-500 bg-mint-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <method.icon className="w-6 h-6 text-gray-700" />
                      <span className="font-semibold">{method.name}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{method.description}</p>
                    <p className="text-xs text-gray-500">Processing: {method.processingTime}</p>
                  </motion.div>
                ))}
              </div>

              {/* Payment Form */}
              <AnimatePresence>
                {selectedPaymentMethod === 'card' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4 mb-8"
                  >
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Card Number
                        </label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          value={formData.cardNumber}
                          onChange={(e) => setFormData({...formData, cardNumber: e.target.value})}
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
                            value={formData.expiryDate}
                            onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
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
                            value={formData.cvv}
                            onChange={(e) => setFormData({...formData, cvv: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          placeholder="John Doe"
                          value={formData.cardName}
                          onChange={(e) => setFormData({...formData, cardName: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {(selectedPaymentMethod === 'jazzcash' || selectedPaymentMethod === 'easypaisa') && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4 mb-8"
                  >
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        placeholder="03XX XXXXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Security Notice */}
              <div className="bg-gray-50 rounded-lg p-4 mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-green-500" />
                  <span className="font-semibold text-gray-900">Secure Payment</span>
                </div>
                <p className="text-sm text-gray-600">
                  Your payment information is encrypted and secure. We never store your card details.
                </p>
              </div>

              {/* Payment Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePayment}
                disabled={!selectedPaymentMethod || isProcessing}
                className="w-full bg-mint-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-mint-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    Complete Purchase - PKR {course.price.toLocaleString()}
                  </>
                )}
              </motion.button>

              <p className="text-xs text-gray-500 text-center mt-4">
                By completing this purchase, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSystem;
