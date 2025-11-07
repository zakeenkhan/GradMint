import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Paperclip, ArrowLeft, CheckCircle, Clock } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import BackButton from '../../components/BackButton';

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  message: string;
  timestamp: string;
  isCompany: boolean;
}

const TaskMessages: React.FC = () => {
  const navigate = useNavigate();
  const { taskId, bidId } = useParams();
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'MSG001',
      senderId: 'COMP001',
      senderName: 'TechVision Solutions',
      message: 'Hi! We reviewed your bid and would like to proceed with you for this project. When can you start?',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      isCompany: true
    },
    {
      id: 'MSG002',
      senderId: 'USER001',
      senderName: 'Ahmed Khan',
      message: 'Thank you for accepting my bid! I can start immediately. I will have the initial wireframes ready within 2 days.',
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      isCompany: false
    }
  ]);

  // Mock task and bid data
  const task = {
    title: 'Build Responsive Landing Page',
    budget: 18000,
    status: 'in-progress' as const
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: Message = {
      id: `MSG${Date.now()}`,
      senderId: 'USER_CURRENT',
      senderName: 'You',
      message: newMessage,
      timestamp: new Date().toISOString(),
      isCompany: false // Change based on user role
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <BackButton fallbackPath="/company/dashboard" />
          <div className="mt-4">
            <h1 className="text-2xl font-bold text-gray-900">{task.title}</h1>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-sm text-gray-600">Budget: PKR {task.budget.toLocaleString()}</span>
              <div className="flex items-center gap-1">
                {task.status === 'in-progress' ? (
                  <>
                    <Clock className="w-4 h-4 text-yellow-600" />
                    <span className="text-sm text-yellow-600 font-medium">In Progress</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-600 font-medium">Completed</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-lg flex flex-col h-[calc(100vh-280px)]">
          {/* Messages List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.isCompany ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`max-w-[70%] ${msg.isCompany ? 'bg-gray-100' : 'bg-mint-600 text-white'} rounded-2xl p-4`}>
                  <p className={`text-sm font-semibold mb-1 ${msg.isCompany ? 'text-gray-900' : 'text-mint-100'}`}>
                    {msg.senderName}
                  </p>
                  <p className={`${msg.isCompany ? 'text-gray-700' : 'text-white'}`}>
                    {msg.message}
                  </p>
                  <p className={`text-xs mt-2 ${msg.isCompany ? 'text-gray-500' : 'text-mint-100'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Message Input */}
          <div className="border-t p-4">
            <div className="flex items-end gap-3">
              <button className="p-3 hover:bg-gray-100 rounded-lg transition-colors">
                <Paperclip className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex-1">
                <textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  rows={2}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 resize-none"
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                className="p-3 bg-mint-600 text-white rounded-lg hover:bg-mint-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Press Enter to send, Shift+Enter for new line
            </p>
          </div>
        </div>

        {/* Project Actions */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <h3 className="font-bold text-gray-900 mb-4">Project Actions</h3>
          <div className="flex gap-3">
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold">
              Mark as Completed
            </button>
            <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-semibold">
              Request Revision
            </button>
            <button className="px-6 py-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors font-semibold">
              Report Issue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskMessages;
