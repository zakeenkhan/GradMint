import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  User, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Info,
  Send,
  MoreVertical,
  Flag,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';

interface ActivityMessage {
  id: string;
  type: 'reviewer_comment' | 'hint' | 'revision_request' | 'approval' | 'system' | 'user_message';
  author: string;
  authorRole: 'reviewer' | 'system' | 'user';
  message: string;
  timestamp: Date;
  isRead: boolean;
  metadata?: {
    taskId?: number;
    revisionReason?: string;
    rating?: number;
  };
}

interface ActivityFeedProps {
  taskId: number;
  onRequestRevision: () => void;
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({
  taskId,
  onRequestRevision
}) => {
  const [messages, setMessages] = useState<ActivityMessage[]>([
    {
      id: '1',
      type: 'system',
      author: 'GradMint System',
      authorRole: 'system',
      message: 'Task assigned. Review the requirements carefully before starting.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      isRead: true
    },
    {
      id: '2',
      type: 'hint',
      author: 'AI Assistant',
      authorRole: 'system',
      message: 'Pro tip: Start with the suggested topics to better understand the requirements.',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
      isRead: true
    },
    {
      id: '3',
      type: 'reviewer_comment',
      author: 'Sarah Chen',
      authorRole: 'reviewer',
      message: 'Looking forward to reviewing your submission. Make sure to include all deliverables mentioned in the requirements.',
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      isRead: false
    }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [showMessageInput, setShowMessageInput] = useState(false);

  const getMessageIcon = (type: string) => {
    switch (type) {
      case 'reviewer_comment':
        return <MessageCircle className="w-4 h-4 text-blue-500" />;
      case 'hint':
        return <Info className="w-4 h-4 text-yellow-500" />;
      case 'revision_request':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'approval':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'system':
        return <Info className="w-4 h-4 text-gray-500" />;
      case 'user_message':
        return <User className="w-4 h-4 text-mint-500" />;
      default:
        return <MessageCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getMessageBgColor = (type: string, authorRole: string) => {
    if (authorRole === 'user') return 'bg-mint-50 border-mint-200';
    
    switch (type) {
      case 'reviewer_comment':
        return 'bg-blue-50 border-blue-200';
      case 'hint':
        return 'bg-yellow-50 border-yellow-200';
      case 'revision_request':
        return 'bg-red-50 border-red-200';
      case 'approval':
        return 'bg-green-50 border-green-200';
      case 'system':
        return 'bg-gray-50 border-gray-200';
      default:
        return 'bg-white border-gray-200';
    }
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message: ActivityMessage = {
      id: Date.now().toString(),
      type: 'user_message',
      author: 'You',
      authorRole: 'user',
      message: newMessage.trim(),
      timestamp: new Date(),
      isRead: true
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
    setShowMessageInput(false);
  };

  const unreadCount = messages.filter(m => !m.isRead).length;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-fit">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageCircle className="w-5 h-5 text-gray-600" />
            <h3 className="font-semibold text-gray-900">Task Activity</h3>
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                {unreadCount}
              </span>
            )}
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`p-3 rounded-lg border ${getMessageBgColor(message.type, message.authorRole)} ${
                !message.isRead ? 'ring-2 ring-blue-200' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {getMessageIcon(message.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-900">
                        {message.author}
                      </span>
                      {message.authorRole === 'reviewer' && (
                        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                          Reviewer
                        </span>
                      )}
                      {message.authorRole === 'system' && (
                        <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2 py-1 rounded-full">
                          System
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{formatTimestamp(message.timestamp)}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {message.message}
                  </p>
                  
                  {/* Message Actions */}
                  {message.authorRole === 'reviewer' && (
                    <div className="flex items-center space-x-2 mt-2">
                      <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-green-600">
                        <ThumbsUp className="w-3 h-3" />
                        <span>Helpful</span>
                      </button>
                      <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-red-600">
                        <Flag className="w-3 h-3" />
                        <span>Report</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {messages.length === 0 && (
          <div className="text-center py-8">
            <MessageCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No activity yet</p>
            <p className="text-gray-400 text-xs mt-1">
              Messages from reviewers will appear here
            </p>
          </div>
        )}
      </div>

      {/* Message Input */}
      <AnimatePresence>
        {showMessageInput && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-200"
          >
            <div className="p-4">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Ask a question or leave a comment..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-mint-500 focus:border-mint-500"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="bg-mint-500 hover:bg-mint-600 disabled:bg-gray-300 text-white px-3 py-2 rounded-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Actions */}
      <div className="p-4 border-t border-gray-200 space-y-2">
        <button
          onClick={() => setShowMessageInput(!showMessageInput)}
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-2"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Send Message</span>
        </button>
        
        <button
          onClick={onRequestRevision}
          className="w-full bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-2"
        >
          <AlertCircle className="w-4 h-4" />
          <span>Request Revision</span>
        </button>
      </div>

      {/* Quick Actions */}
      <div className="px-4 pb-4">
        <div className="text-xs text-gray-500 mb-2">Quick Actions</div>
        <div className="flex flex-wrap gap-2">
          <button className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs hover:bg-blue-200 transition-colors">
            Need clarification
          </button>
          <button className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs hover:bg-yellow-200 transition-colors">
            Technical issue
          </button>
          <button className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs hover:bg-green-200 transition-colors">
            Ready for review
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActivityFeed;
