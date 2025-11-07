import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, DollarSign, Briefcase, Award, Users, TrendingUp } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen w-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 gradient-mint-navy opacity-90"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-4 sm:left-10 text-white/10"
        >
          <BookOpen className="h-16 w-16 sm:h-24 sm:w-24" />
        </motion.div>
        
        <motion.div
          animate={{
            y: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-40 right-4 sm:right-20 text-white/10"
        >
          <Award className="h-20 w-20 sm:h-32 sm:w-32" />
        </motion.div>
        
        <motion.div
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-20 left-1/4 text-white/10"
        >
          <DollarSign className="h-28 w-28" />
        </motion.div>
        
        <motion.div
          animate={{
            y: [0, 15, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-40 right-1/3 text-white/10"
        >
          <Briefcase className="h-20 w-20" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-poppins font-bold text-white mb-4 sm:mb-6 px-4">
           Where Fresh Minds Meet 
            <span className="block text-mint-300">Real Opportunities.</span>
          </h1>
          
          <p className="text-base sm:text-xl md:text-2xl text-white/90 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
            Master skills. Make money. Get hired — all in one place
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-12 px-4">
            <Link to="/learning" className="w-full sm:w-auto group">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-mint-400 text-navy-900 rounded-lg font-semibold text-base sm:text-lg hover:bg-mint-300 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <span>Start Learning</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            
            <Link to="/earning" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-lg font-semibold text-base sm:text-lg hover:bg-white/20 transition-all duration-200 flex items-center justify-center"
              >
                Start Earning
              </motion.button>
            </Link>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto px-4"
          >
            <div className="text-white">
              <div className="flex items-center justify-center mb-2">
                <Users className="h-8 w-8 text-mint-300" />
              </div>
              <div className="text-3xl font-bold">500+</div>
              <div className="text-sm text-white/70">Graduates Mentored</div>
            </div>
            
            <div className="text-white">
              <div className="flex items-center justify-center mb-2">
                <Briefcase className="h-8 w-8 text-mint-300" />
              </div>
              <div className="text-3xl font-bold">120+</div>
              <div className="text-sm text-white/70">Partner Companies</div>
            </div>
            
            <div className="text-white">
              <div className="flex items-center justify-center mb-2">
                <DollarSign className="h-8 w-8 text-mint-300" />
              </div>
              <div className="text-3xl font-bold">PKR 2M+</div>
              <div className="text-sm text-white/70">Earned by Students</div>
            </div>
            
            <div className="text-white">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="h-8 w-8 text-mint-300" />
              </div>
              <div className="text-3xl font-bold">85%</div>
              <div className="text-sm text-white/70">Hiring Rate</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
