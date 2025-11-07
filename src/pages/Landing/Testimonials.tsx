import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Ahmed Hassan',
    role: 'Frontend Developer',
    company: 'TechCorp Islamabad',
    image: 'https://i.pravatar.cc/150?img=1',
    content: 'GradMint transformed my career! I went from a confused fresh graduate to a confident developer earning PKR 80,000/month in just 4 months.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Fatima Ali',
    role: 'Data Analyst',
    company: 'DataSoft Solutions',
    image: 'https://i.pravatar.cc/150?img=2',
    content: 'The AI assessment helped me discover my passion for data science. The paid projects gave me real experience that impressed employers.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Hassan Malik',
    role: 'Full Stack Developer',
    company: 'StartupHub',
    image: 'https://i.pravatar.cc/150?img=3',
    content: 'I earned PKR 50,000 while learning! The progressive task system is genius - I built my portfolio and got paid at the same time.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Ayesha Khan',
    role: 'UI/UX Designer',
    company: 'DesignStudio',
    image: 'https://i.pravatar.cc/150?img=4',
    content: 'The mentorship and real client projects prepared me better than any bootcamp could. I got hired within 2 weeks of completing the program!',
    rating: 5,
  },
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-mint-50 to-blue-50">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-10 md:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-poppins font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            Success <span className="text-mint-500">Stories</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Hear from graduates who transformed their careers with GradMint
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative px-4 sm:px-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 md:p-8 lg:p-12"
              >
                <Quote className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 text-mint-200 mb-3 sm:mb-4" />
                
                <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-4 sm:mb-6 italic leading-relaxed">
                  "{testimonials[currentIndex].content}"
                </p>

                <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-4">
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover"
                    />
                    <div className="text-center sm:text-left">
                      <h4 className="font-poppins font-semibold text-gray-900 text-sm sm:text-base">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600">
                        {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                      </p>
                    </div>
                  </div>

                  <div className="flex space-x-1">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-gold-500 text-gold-500" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow touch-manipulation"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-gray-600" />
            </button>
            
            <button
              onClick={nextTestimonial}
              className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow touch-manipulation"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-gray-600" />
            </button>
          </div>

          {/* Dots Indicator & Mobile Navigation */}
          <div className="flex justify-center items-center space-x-4 mt-6 sm:mt-8">
            {/* Mobile Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="sm:hidden bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow touch-manipulation"
            >
              <ChevronLeft className="h-5 w-5 text-gray-600" />
            </button>
            
            {/* Dots */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 touch-manipulation ${
                    index === currentIndex
                      ? 'w-6 sm:w-8 bg-mint-500'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
            
            <button
              onClick={nextTestimonial}
              className="sm:hidden bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow touch-manipulation"
            >
              <ChevronRight className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
