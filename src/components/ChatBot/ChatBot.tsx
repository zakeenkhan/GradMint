import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, RotateCcw } from 'lucide-react';
import './chatbot.css';
import { knowledgeBase } from './knowledgeBase';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface QuickReply {
  label: string;
  value: string;
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hideFloat, setHideFloat] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Quick reply suggestions
  const quickReplies: QuickReply[] = [
    { label: '📚 Explore Courses', value: 'Tell me about courses' },
    { label: '💼 How to Earn?', value: 'How can I earn?' },
    { label: '📞 Contact Support', value: 'How do I contact support?' },
    { label: '🎓 About GradMint', value: 'What is GradMint?' },
  ];

  // Load chat history from localStorage and handle first-time vs returning users
  useEffect(() => {
    const savedMessages = localStorage.getItem('gradmint_chat_history');
    const hasVisitedBefore = localStorage.getItem('gradmint_user_visited');
    
    if (savedMessages) {
      try {
        const parsed = JSON.parse(savedMessages);
        const normalized = Array.isArray(parsed)
          ? parsed.map((m: any) => ({
              ...m,
              // ensure timestamp is a Date instance
              timestamp: m?.timestamp ? new Date(m.timestamp) : new Date(),
            }))
          : [];
        setMessages(normalized);
      } catch {
        setMessages([]);
      }
    } else if (!hasVisitedBefore) {
      // First-time visitor - show comprehensive welcome
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        text: "👋 Welcome to GradMint! I'm your AI assistant, here to guide you through our platform where fresh IT graduates learn real skills and earn real experience.\n\n🎯 I can help you with:\n• Course recommendations & enrollment\n• Earning opportunities & tasks\n• Company connections & job applications\n• Platform navigation & features\n\nWhat would you like to explore first?",
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
      // Mark user as visited
      localStorage.setItem('gradmint_user_visited', 'true');
    } else {
      // Returning user with no chat history - show brief welcome
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        text: "👋 Welcome back to GradMint! I'm here to help you with courses, earning opportunities, company connections, and more. What would you like to know?",
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, []);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('gradmint_chat_history', JSON.stringify(messages));
    }
  }, [messages]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Hide floating button when any input/select/textarea is focused (to avoid overlap with native dropdowns)
  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const tag = t.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') {
        setHideFloat(true);
      }
    };
    const onFocusOut = () => {
      // Slight delay to allow focus to move between elements
      setTimeout(() => {
        const ae = document.activeElement as HTMLElement | null;
        if (!ae || (ae.tagName !== 'INPUT' && ae.tagName !== 'SELECT' && ae.tagName !== 'TEXTAREA')) {
          setHideFloat(false);
        }
      }, 50);
    };
    document.addEventListener('focusin', onFocusIn as any);
    document.addEventListener('focusout', onFocusOut as any);
    return () => {
      document.removeEventListener('focusin', onFocusIn as any);
      document.removeEventListener('focusout', onFocusOut as any);
    };
  }, []);

  // Find best matching response from knowledge base
  const findResponse = (userInput: string): string => {
    const normalize = (s: string) => s.toLowerCase().replace(/[\p{P}\p{S}]+/gu, ' ').replace(/\s+/g, ' ').trim();
    const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const input = normalize(userInput);

    let bestScore = 0;
    let bestAnswer = "";

    for (const entry of knowledgeBase) {
      let score = 0;
      let maxSpecificity = 0; // tracks longest exact phrase match

      for (const rawKw of entry.keywords) {
        const kw = normalize(rawKw);
        if (!kw) continue;

        const wordCount = kw.split(' ').length;
        const len = kw.length;
        const boundary = new RegExp(`\\b${escapeRegExp(kw)}\\b`, 'i');

        if (boundary.test(input)) {
          // Exact phrase with word boundaries: heavily weighted by specificity
          score += 100 * wordCount + len;
          maxSpecificity = Math.max(maxSpecificity, len);
        } else if (input.includes(kw)) {
          // Partial include: lower weight
          score += 10 * wordCount + Math.min(len, 10);
        }
      }

      // Favor entries with higher specificity when scores tie
      const tieBreaker = maxSpecificity;
      const finalScore = score * 1000 + tieBreaker; // pack tie-breaker

      if (finalScore > bestScore) {
        bestScore = finalScore;
        bestAnswer = entry.answer;
      }
    }

    if (bestAnswer) return bestAnswer;
    
    // Enhanced fallback for irrelevant questions
    const irrelevantKeywords = ['weather', 'sports', 'politics', 'news', 'food', 'movie', 'music', 'game', 'celebrity', 'personal', 'relationship', 'health', 'medicine', 'recipe', 'travel', 'shopping'];
    const hasIrrelevantContent = irrelevantKeywords.some(keyword => input.includes(keyword));
    
    if (hasIrrelevantContent) {
      return "I'm GradMint's AI assistant, specialized in helping with our platform - courses, earning opportunities, company connections, and career guidance. For questions outside of GradMint services, I'd recommend consulting other resources. How can I help you with your learning or career journey on GradMint? 🚀";
    }
    
    return "I can help guide you through GradMint! Here's what I can assist with:\n\n🎓 **Learning**: Courses, assessments, certificates\n💰 **Earning**: Tasks, evaluations, payments\n🏢 **Companies**: Job applications, partnerships\n👥 **Community**: Forums, mentorship\n📊 **Profile**: Portfolio, progress tracking\n\nWhat would you like to explore? 😊";
  };

  // Handle sending a message
  const handleSendMessage = (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot typing and respond
    setTimeout(() => {
      const botResponse = findResponse(messageText);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 800);
  };

  // Handle quick reply click
  const handleQuickReply = (value: string) => {
    handleSendMessage(value);
  };

  // Clear chat history
  const clearChat = () => {
    setMessages([]);
    localStorage.removeItem('gradmint_chat_history');
    // Show proper greeting message after clearing chat
    const welcomeMessage: Message = {
      id: Date.now().toString(),
      text: "👋 Hello! Welcome to GradMint — where fresh graduates learn real skills and earn real experience. I can help you with courses, earning opportunities, company connections, and more. What would you like to know?",
      sender: 'bot',
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && !hideFloat && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="chatbot-float-button"
            aria-label="Open chat"
          >
            <Bot className="w-6 h-6" />
            <motion.div
              className="chatbot-pulse-ring"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.25, 0, 0.25],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="chatbot-window"
          >
            {/* Header */}
            <div className="chatbot-header">
              <div className="flex items-center space-x-3">
                <div className="chatbot-avatar">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="chatbot-title">GradMint Assistant</h3>
                  <p className="chatbot-subtitle">Always here to help 🚀</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={clearChat}
                  className="chatbot-clear-btn"
                  aria-label="Clear chat"
                  title="Clear chat history"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="chatbot-close-btn"
                  aria-label="Close chat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages Container */}
            <div className="chatbot-messages">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`chatbot-message ${message.sender === 'user' ? 'chatbot-message-user' : 'chatbot-message-bot'}`}
                >
                  <div className="chatbot-message-bubble">
                    {message.text}
                  </div>
                  <span className="chatbot-message-time">
                    {new Date(message.timestamp as any).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="chatbot-message chatbot-message-bot"
                >
                  <div className="chatbot-typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length <= 2 && (
              <div className="chatbot-quick-replies">
                {quickReplies.map((reply, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleQuickReply(reply.value)}
                    className="chatbot-quick-reply-btn"
                  >
                    {reply.label}
                  </motion.button>
                ))}
              </div>
            )}

            {/* Input Area */}
            <div className="chatbot-input-container">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Type your message..."
                className="chatbot-input"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim()}
                className="chatbot-send-btn"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>

            {/* Footer Actions */}
            <div className="chatbot-footer">
              <button onClick={clearChat} className="chatbot-clear-btn">
                Clear Chat
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
