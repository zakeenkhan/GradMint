import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  TrendingDown,
  Users,
  Clock,
  DollarSign,
  Target,
  Zap,
  Award,
  ArrowRight,
  BookOpen,
  Briefcase
} from 'lucide-react';

const ProblemSolution: React.FC = () => {
  const problems = [
    {
      icon: TrendingDown,
      title: "Skills Gap Crisis",
      description: "70% of IT graduates in Pakistan lack industry-ready skills, creating a massive gap between education and employment requirements.",
      stat: "70%",
      color: "text-red-600"
    },
    {
      icon: Clock,
      title: "Delayed Career Start",
      description: "Fresh graduates spend 6-12 months searching for their first job, losing valuable time and confidence in the process.",
      stat: "6-12 months",
      color: "text-orange-600"
    },
    {
      icon: Users,
      title: "Limited Opportunities",
      description: "Most opportunities are concentrated in major cities, leaving talented graduates in smaller cities without access to quality jobs.",
      stat: "Limited Access",
      color: "text-yellow-600"
    },
    {
      icon: DollarSign,
      title: "Low Starting Salaries",
      description: "Due to skill gaps, graduates often accept low-paying positions that don't reflect their potential or education investment.",
      stat: "Below Potential",
      color: "text-red-500"
    }
  ];

  const solutions = [
    {
      icon: BookOpen,
      title: "Industry-Aligned Learning",
      description: "Curated courses designed by industry experts, focusing on real-world skills that employers actually need.",
      benefit: "100% Job-Ready Skills",
      color: "text-mint-600"
    },
    {
      icon: Briefcase,
      title: "Learn While Earning",
      description: "Progressive micro-tasks and projects that let students earn money while building their portfolio and gaining experience.",
      benefit: "Earn PKR 50,000+/month",
      color: "text-blue-600"
    },
    {
      icon: Award,
      title: "Verified Certifications",
      description: "Blockchain-secured certificates that employers trust, with direct verification links for instant credibility.",
      benefit: "Employer Trusted",
      color: "text-purple-600"
    },
    {
      icon: Target,
      title: "Direct Company Access",
      description: "Connect directly with hiring companies in Islamabad, bypassing traditional recruitment barriers.",
      benefit: "Skip the Queue",
      color: "text-green-600"
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            The Problem We're Solving
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Fresh IT graduates in Pakistan face significant challenges transitioning from education to employment. 
            GradMint bridges this gap with a comprehensive solution.
          </p>
        </motion.div>

        {/* Problem Section */}
        <div className="mb-12 sm:mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-10 md:mb-12"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-red-100 rounded-full mb-3 sm:mb-4">
              <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-red-600" />
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">Current Challenges</h3>
            <p className="text-base sm:text-lg text-gray-600 px-4">
              The harsh reality facing fresh IT graduates in Pakistan today
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {problems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="p-2 sm:p-3 bg-red-50 rounded-lg">
                    <problem.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${problem.color}`} />
                  </div>
                  <div className="ml-2 sm:ml-3">
                    <div className={`text-lg sm:text-xl md:text-2xl font-bold ${problem.color}`}>
                      {problem.stat}
                    </div>
                  </div>
                </div>
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                  {problem.title}
                </h4>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {problem.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Arrow Transition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12 sm:mb-16 md:mb-20"
        >
          <div className="bg-mint-600 rounded-full p-3 sm:p-4">
            <ArrowRight className="w-6 h-6 sm:w-8 sm:h-8 text-white transform rotate-90" />
          </div>
        </motion.div>

        {/* Solution Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-10 md:mb-12"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-mint-100 rounded-full mb-3 sm:mb-4">
              <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-mint-600" />
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">Our Solution</h3>
            <p className="text-base sm:text-lg text-gray-600 px-4">
              A comprehensive platform that transforms challenges into opportunities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-shadow border-t-4 border-mint-500"
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-mint-50 rounded-lg">
                    <solution.icon className={`w-6 h-6 ${solution.color}`} />
                  </div>
                  <div className="ml-3">
                    <div className={`text-sm font-bold ${solution.color}`}>
                      {solution.benefit}
                    </div>
                  </div>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {solution.title}
                </h4>
                <p className="text-gray-600 text-sm">
                  {solution.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Impact Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 md:mt-20 bg-gradient-to-r from-mint-600 to-mint-700 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white"
        >
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl font-bold mb-2">Expected Impact</h3>
            <p className="text-mint-100 text-sm sm:text-base">
              Transforming the IT job market in Islamabad, one graduate at a time
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">90%</div>
              <div className="text-mint-100 text-xs sm:text-sm">Job Placement Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">3x</div>
              <div className="text-mint-100 text-xs sm:text-sm">Faster Employment</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">50%</div>
              <div className="text-mint-100 text-xs sm:text-sm">Higher Starting Salary</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">1000+</div>
              <div className="text-mint-100 text-xs sm:text-sm">Graduates Empowered</div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 text-center"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 px-4">
            Ready to Transform Your Career?
          </h3>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            Join thousands of graduates who are already building successful careers through GradMint's 
            innovative learn-to-earn platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <Link to="/learning" className="bg-mint-600 text-white px-6 sm:px-8 py-3 rounded-lg hover:bg-mint-700 transition-colors font-semibold text-sm sm:text-base text-center">
              Start Learning Today
            </Link>
            <Link to="/assessment" className="border-2 border-mint-600 text-mint-600 px-6 sm:px-8 py-3 rounded-lg hover:bg-mint-50 transition-colors font-semibold text-sm sm:text-base text-center">
              Take Free Assessment
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSolution;
