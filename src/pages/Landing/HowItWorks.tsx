import React from 'react';
import { motion } from 'framer-motion';
import { Brain, BookOpen, DollarSign, Briefcase, CheckCircle, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: Brain,
    title: 'Assess Your Skills',
    description: 'Take our AI-powered assessment to discover your ideal career path and current skill level.',
    color: 'bg-mint-500',
  },
  {
    icon: BookOpen,
    title: 'Learn & Grow',
    description: 'Enroll in industry-relevant courses designed specifically for Islamabad\'s IT market.',
    color: 'bg-blue-500',
  },
  {
    icon: DollarSign,
    title: 'Earn Real Money',
    description: 'Complete paid micro-projects from real companies to build experience and earn.',
    color: 'bg-gold-500',
  },
  {
    icon: Briefcase,
    title: 'Get Hired',
    description: 'Connect with top Islamabad companies looking for verified, skilled fresh graduates.',
    color: 'bg-navy-500',
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-gray-900 mb-3 sm:mb-4">
            How <span className="text-mint-500">GradMint</span> Works
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Your journey from graduation to employment in 4 simple steps
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-5 md:p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                <div className={`${step.color} w-10 h-10 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center mb-3 sm:mb-4`}>
                  <step.icon className="h-5 w-5 sm:h-7 sm:w-7 text-white" />
                </div>
                
                <h3 className="text-base sm:text-xl font-poppins font-semibold text-gray-900 mb-2 sm:mb-3">
                  {step.title}
                </h3>
                
                <p className="text-sm sm:text-base text-gray-600">
                  {step.description}
                </p>
                
                <div className="mt-4 flex items-center text-mint-500">
                  <span className="text-sm font-medium">Step {index + 1}</span>
                  <CheckCircle className="h-4 w-4 ml-2" />
                </div>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <ArrowRight className="h-8 w-8 text-gray-300" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <button className="btn-primary inline-flex items-center space-x-2">
            <span>Take Free Assessment</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
