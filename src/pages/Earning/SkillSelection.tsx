import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Monitor,
  Server,
  Layers,
  Smartphone,
  Database,
  Palette,
  Globe,
  Brain,
  ArrowRight,
  Target
} from 'lucide-react';

interface Skill {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  description: string;
  color: string;
}

const availableSkills: Skill[] = [
  {
    id: 'frontend',
    name: 'Frontend Development',
    icon: Monitor,
    description: 'React, JavaScript, HTML, CSS, responsive design',
    color: 'bg-blue-500'
  },
  {
    id: 'backend',
    name: 'Backend Development',
    icon: Server,
    description: 'Node.js, APIs, databases, server architecture',
    color: 'bg-green-500'
  },
  {
    id: 'fullstack',
    name: 'Full Stack Development',
    icon: Layers,
    description: 'Complete web application development',
    color: 'bg-purple-500'
  },
  {
    id: 'mobile',
    name: 'Mobile Development',
    icon: Smartphone,
    description: 'React Native, Flutter, mobile app development',
    color: 'bg-pink-500'
  },
  {
    id: 'database',
    name: 'Database Management',
    icon: Database,
    description: 'SQL, NoSQL, database design and optimization',
    color: 'bg-indigo-500'
  },
  {
    id: 'uiux',
    name: 'UI/UX Design',
    icon: Palette,
    description: 'User interface design, user experience, prototyping',
    color: 'bg-orange-500'
  },
  {
    id: 'devops',
    name: 'DevOps & Cloud',
    icon: Globe,
    description: 'AWS, Docker, CI/CD, cloud infrastructure',
    color: 'bg-teal-500'
  },
  {
    id: 'ai',
    name: 'AI & Machine Learning',
    icon: Brain,
    description: 'Python, TensorFlow, data science, ML algorithms',
    color: 'bg-red-500'
  }
];

const SkillSelection: React.FC = () => {
  const navigate = useNavigate();
  const [selectedSkill, setSelectedSkill] = useState<string>('');

  const handleSkillSelect = (skillId: string) => {
    setSelectedSkill(skillId);
  };

  const startEvaluation = () => {
    if (selectedSkill) {
      // Navigate to evaluation test with selected skill
      navigate(`/earning/evaluation?skill=${selectedSkill}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 sm:mb-12"
        >
          <div className="w-16 h-16 bg-mint-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Target className="w-8 h-8 text-mint-600" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-poppins font-bold text-navy-900 mb-3 sm:mb-4">
            Choose Your Skill Assessment
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Select the technology skill you want to be evaluated on. Each assessment contains 25 questions 
            covering conceptual knowledge, understanding, and practical implementation.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-8">
          {availableSkills.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              onClick={() => handleSkillSelect(skill.id)}
              className={`bg-white rounded-xl p-3 sm:p-5 shadow-sm hover:shadow-lg transition-all duration-200 cursor-pointer border-2 overflow-hidden min-w-0 flex flex-col h-full ${
                selectedSkill === skill.id 
                  ? 'border-mint-500 ring-2 ring-mint-200' 
                  : 'border-gray-200 hover:border-mint-300'
              }`}
            >
              <div className={`w-8 h-8 sm:w-12 sm:h-12 ${skill.color} rounded-lg flex items-center justify-center mb-2 sm:mb-3`}>
                <skill.icon className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
              </div>
              <h3 className="text-sm sm:text-base font-semibold text-navy-900 mb-1 sm:mb-1.5 line-clamp-2">
                {skill.name}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-snug line-clamp-2 sm:line-clamp-2 break-words hyphens-auto">
                {skill.description}
              </p>
              {selectedSkill === skill.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-2 sm:mt-3 flex items-center text-mint-600 text-xs sm:text-sm font-medium"
                >
                  <div className="w-2 h-2 bg-mint-600 rounded-full mr-2" />
                  Selected
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Assessment Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-sm p-8 mb-8"
        >
          <h2 className="text-2xl font-semibold text-navy-900 mb-6">Assessment Structure</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-blue-600 font-bold">8</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Conceptual Questions</h3>
              <p className="text-sm text-gray-600">Core concepts and definitions</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-green-600 font-bold">9</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Understanding Questions</h3>
              <p className="text-sm text-gray-600">Application and reasoning</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-purple-600 font-bold">8</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Implementation Questions</h3>
              <p className="text-sm text-gray-600">Hands-on coding challenges</p>
            </div>
          </div>
        </motion.div>

        {/* Start Button */}
        <div className="text-center">
          <motion.button
            whileHover={{ scale: selectedSkill ? 1.02 : 1 }}
            whileTap={{ scale: selectedSkill ? 0.98 : 1 }}
            onClick={startEvaluation}
            disabled={!selectedSkill}
            className={`px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center space-x-2 mx-auto ${
              selectedSkill
                ? 'bg-mint-600 text-white hover:bg-mint-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <span>Start {selectedSkill ? availableSkills.find(s => s.id === selectedSkill)?.name : 'Assessment'}</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
          
          {!selectedSkill && (
            <p className="text-sm text-gray-500 mt-3">
              Please select a skill to continue
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SkillSelection;
