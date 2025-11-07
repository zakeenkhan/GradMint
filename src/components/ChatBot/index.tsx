import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi! I\'m Mint-Bot 🌱 Your AI career guide. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickResponses = [
    'What courses do you offer?',
    'How can I start earning?',
    'Tell me about the assessment',
    'How much can I earn?',
  ];

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('course') || lowerMessage.includes('learn')) {
      return 'We offer courses in Web Development, Data Science, UI/UX Design, Mobile Development, and more! Each course is designed for Islamabad\'s job market. Would you like to take our free assessment to find your perfect path?';
    }
    
    if (lowerMessage.includes('earn') || lowerMessage.includes('money')) {
      return 'You can start earning through our micro-projects! Complete courses to unlock paid tasks from real companies. Students typically earn PKR 20,000-50,000 while learning. Want to see available tasks?';
    }
    
    if (lowerMessage.includes('assessment') || lowerMessage.includes('test')) {
      return 'Our AI assessment takes just 15 minutes! It analyzes your skills, interests, and goals to recommend the perfect career path. It\'s completely free. Ready to discover your potential?';
    }
    
    if (lowerMessage.includes('job') || lowerMessage.includes('hire')) {
      return '85% of our graduates get hired within 3 months! We connect you directly with 120+ partner companies in Islamabad. Build your portfolio with us and stand out to employers!';
    }
    
    return 'That\'s a great question! I can help you with courses, earning opportunities, career assessment, and job placement. What would you like to know more about?';
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickResponse = (text: string) => {
    setInputValue(text);
    handleSend();
  };

  return (
    <>
      {/* Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-mint-500 text-white p-3 sm:p-4 rounded-full shadow-lg hover:bg-mint-600 transition-all duration-200 z-50 touch-manipulation"
          >
            <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
            <span className="sr-only">Open Chat</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed inset-0 sm:bottom-6 sm:right-6 sm:left-auto sm:top-auto w-full sm:w-96 h-full sm:h-[600px] bg-white sm:rounded-2xl shadow-2xl z-50 flex flex-col sm:max-h-[90vh]"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-mint-500 to-mint-600 text-white p-3 sm:p-4 sm:rounded-t-2xl flex items-center justify-between flex-shrink-0 safe-area-top">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="h-4 w-4 sm:h-6 sm:w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">Mint-Bot</h3>
                  <p className="text-xs text-white/80">AI Career Assistant</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors touch-manipulation"
              >
                <X className="h-5 w-5" />
                <span className="sr-only">Close Chat</span>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 overscroll-contain">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[85%] sm:max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === 'bot' ? 'bg-mint-100' : 'bg-navy-100'
                    }`}>
                      {message.sender === 'bot' ? (
                        <Bot className="h-3 w-3 sm:h-5 sm:w-5 text-mint-600" />
                      ) : (
                        <User className="h-3 w-3 sm:h-5 sm:w-5 text-navy-600" />
                      )}
                    </div>
                    <div className={`px-3 sm:px-4 py-2 rounded-2xl text-sm sm:text-base ${
                      message.sender === 'bot'
                        ? 'bg-gray-100 text-gray-800'
                        : 'bg-mint-500 text-white'
                    }`}>
                      <p className="leading-relaxed">{message.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center space-x-2"
                >
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-mint-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="h-3 w-3 sm:h-5 sm:w-5 text-mint-600" />
                  </div>
                  <div className="bg-gray-100 px-3 sm:px-4 py-2 rounded-2xl">
                    <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Responses */}
            {messages.length === 1 && (
              <div className="px-3 sm:px-4 pb-2">
                <p className="text-xs text-gray-500 mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {quickResponses.map((response, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickResponse(response)}
                      className="text-xs sm:text-sm bg-gray-100 hover:bg-gray-200 active:bg-gray-300 px-2 sm:px-3 py-1 rounded-full transition-colors touch-manipulation"
                    >
                      {response}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-3 sm:p-4 border-t bg-gray-50 sm:bg-white flex-shrink-0 safe-area-bottom">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 px-3 sm:px-4 py-2.5 sm:py-2 border border-gray-200 rounded-full focus:outline-none focus:border-mint-500 focus:ring-2 focus:ring-mint-500/20 text-sm sm:text-base"
                />
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="p-2.5 sm:p-2 bg-mint-500 text-white rounded-full hover:bg-mint-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors touch-manipulation"
                >
                  <Send className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="sr-only">Send Message</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
