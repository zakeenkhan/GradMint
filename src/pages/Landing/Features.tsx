import React from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  Award, 
  DollarSign, 
  Users, 
  Shield, 
  TrendingUp,
  Clock,
  MapPin,
  Zap
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Career Guidance',
    description: 'Our intelligent chatbot analyzes your skills and interests to recommend the perfect career path.',
  },
  {
    icon: Award,
    title: 'Verified Certificates',
    description: 'Earn blockchain-verified certificates that companies trust and value.',
  },
  {
    icon: DollarSign,
    title: 'Earn While You Learn',
    description: 'Complete real projects from companies and earn money as you build your portfolio.',
  },
  {
    icon: Users,
    title: 'Mentorship Support',
    description: 'Get guidance from industry experts and experienced professionals.',
  },
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'All payments are secured through escrow with guaranteed payouts.',
  },
  {
    icon: TrendingUp,
    title: 'Progressive Learning',
    description: 'Start from basics and progress to advanced projects at your own pace.',
  },
  {
    icon: Clock,
    title: 'Flexible Schedule',
    description: 'Learn and work on projects according to your own timeline.',
  },
  {
    icon: MapPin,
    title: 'Islamabad Focused',
    description: 'Tailored specifically for Islamabad\'s IT job market and companies.',
  },
  {
    icon: Zap,
    title: 'Fast Track to Employment',
    description: 'Our graduates get hired 3x faster than traditional job seekers.',
  },
];

const Features: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-gray-900 mb-3 sm:mb-4">
            Why Choose <span className="text-mint-500">GradMint</span>?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            We provide everything you need to transform from a fresh graduate to a job-ready professional
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="bg-gray-50 rounded-lg sm:rounded-xl p-4 sm:p-6 hover:bg-white hover:shadow-lg transition-all duration-300 h-full">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-mint-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-mint-500 transition-colors duration-300">
                  <feature.icon className="h-5 w-5 sm:h-6 sm:w-6 text-mint-600 group-hover:text-white transition-colors duration-300" />
                </div>
                
                <h3 className="text-lg sm:text-xl font-poppins font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                
                <p className="text-sm sm:text-base text-gray-600">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
