import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft, ThumbsUp, MessageCircle, Share2, Flag, CheckCircle,
  User, Send, MoreHorizontal, Award
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { forumPostsData, forumCommentsData, ForumPost, ForumComment } from '../../data/community';

const ForumDiscussion: React.FC = () => {
  const navigate = useNavigate();
  const { postId } = useParams();
  const [newComment, setNewComment] = useState('');
  
  // Get post from data
  const [post, setPost] = useState<ForumPost | undefined>(
    forumPostsData.find(p => p.id === postId)
  );
  
  // Get comments for this post
  const [comments, setComments] = useState<ForumComment[]>(
    forumCommentsData.filter(c => c.postId === postId)
  );

  const [likedPost, setLikedPost] = useState(false);
  const [likedComments, setLikedComments] = useState<Set<string>>(new Set());

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Post not found</h2>
          <button
            onClick={() => navigate('/community')}
            className="text-mint-600 hover:text-mint-700"
          >
            ← Back to Community
          </button>
        </div>
      </div>
    );
  }

  const handleLikePost = () => {
    if (!post) return;
    const currentUserId = 'USER_CURRENT'; // Get from auth context
    const newLikedBy = likedPost
      ? post.likedBy.filter(id => id !== currentUserId)
      : [...post.likedBy, currentUserId];
    
    setPost({
      ...post,
      likes: newLikedBy.length,
      likedBy: newLikedBy
    });
    setLikedPost(!likedPost);
  };

  const handleLikeComment = (commentId: string) => {
    const currentUserId = 'USER_CURRENT';
    setComments(comments.map(comment => {
      if (comment.id === commentId) {
        const isLiked = likedComments.has(commentId);
        const newLikedBy = isLiked
          ? comment.likedBy.filter(id => id !== currentUserId)
          : [...comment.likedBy, currentUserId];
        
        if (isLiked) {
          likedComments.delete(commentId);
        } else {
          likedComments.add(commentId);
        }
        setLikedComments(new Set(likedComments));
        
        return {
          ...comment,
          likes: newLikedBy.length,
          likedBy: newLikedBy
        };
      }
      return comment;
    }));
  };

  const handleSubmitComment = () => {
    if (!newComment.trim() || !post) return;

    const comment: ForumComment = {
      id: `COMMENT${Date.now()}`,
      postId: post.id,
      content: newComment.trim(),
      author: {
        id: 'USER_CURRENT',
        name: 'You',
        role: 'student',
        verified: false
      },
      createdAt: new Date().toISOString(),
      likes: 0,
      likedBy: []
    };

    setComments([...comments, comment]);
    setPost({ ...post, replies: post.replies + 1 });
    setNewComment('');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <button
          onClick={() => navigate('/community')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Community</span>
        </button>

        {/* Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-6"
        >
          {/* Author Info */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start space-x-3">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-lg">{post.author.name}</h4>
                  {post.author.verified && (
                    <CheckCircle className="w-5 h-5 text-blue-500" />
                  )}
                  <span className={`px-2 py-0.5 text-xs rounded-full ${
                    post.author.role === 'mentor' ? 'bg-purple-100 text-purple-700' :
                    post.author.role === 'company' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {post.author.role}
                  </span>
                </div>
                <p className="text-sm text-gray-500">
                  Posted {new Date(post.createdAt).toLocaleDateString()} • {post.category}
                </p>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <MoreHorizontal className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Title & Content */}
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 break-words">{post.title}</h1>
          <p className="text-gray-700 mb-4 leading-relaxed break-words whitespace-normal">{post.content}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-mint-100 text-mint-700 text-sm rounded-full">
                #{tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-4 border-t">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                onClick={handleLikePost}
                className={`flex items-center gap-2 ${likedPost ? 'text-mint-600' : 'text-gray-600'} hover:text-mint-600`}
              >
                <ThumbsUp className={`w-5 h-5 ${likedPost ? 'fill-mint-600' : ''}`} />
                <span className="font-medium">{post.likes}</span>
              </button>
              <div className="flex items-center gap-2 text-gray-600">
                <MessageCircle className="w-5 h-5" />
                <span className="font-medium">{post.replies} replies</span>
              </div>
              <button className="flex items-center gap-2 text-gray-600 hover:text-mint-600">
                <Share2 className="w-5 h-5" />
                <span>Share</span>
              </button>
            </div>
            <button className="flex items-center gap-2 text-gray-500 hover:text-red-600">
              <Flag className="w-4 h-4" />
              <span className="text-sm">Report</span>
            </button>
          </div>
        </motion.div>

        {/* Comments Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            {comments.length} {comments.length === 1 ? 'Reply' : 'Replies'}
          </h3>

          {/* Comment Input */}
          <div className="mb-6">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Share your thoughts or answer the question..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-mint-500 mb-3"
            />
            <div className="flex justify-end">
              <button
                onClick={handleSubmitComment}
                disabled={!newComment.trim()}
                className="px-6 py-2 bg-mint-600 text-white rounded-lg hover:bg-mint-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Post Reply
              </button>
            </div>
          </div>

          {/* Comments List */}
          <div className="space-y-4">
            {comments.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <MessageCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No replies yet. Be the first to answer!</p>
              </div>
            ) : (
              comments.map((comment) => (
                <motion.div
                  key={comment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg border ${
                    comment.isAccepted ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h5 className="font-medium">{comment.author.name}</h5>
                          {comment.author.verified && (
                            <CheckCircle className="w-4 h-4 text-blue-500" />
                          )}
                          <span className={`px-2 py-0.5 text-xs rounded-full ${
                            comment.author.role === 'mentor' ? 'bg-purple-100 text-purple-700' :
                            comment.author.role === 'company' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {comment.author.role}
                          </span>
                          {comment.isAccepted && (
                            <span className="flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                              <Award className="w-3 h-3" />
                              Accepted Answer
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <button className="p-1 hover:bg-gray-200 rounded">
                      <MoreHorizontal className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>

                  <p className="text-gray-700 mb-3 ml-12 break-words whitespace-normal">{comment.content}</p>

                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 ml-12">
                    <button
                      onClick={() => handleLikeComment(comment.id)}
                      className={`flex items-center gap-1 text-sm ${
                        likedComments.has(comment.id) ? 'text-mint-600' : 'text-gray-600'
                      } hover:text-mint-600`}
                    >
                      <ThumbsUp className={`w-4 h-4 ${likedComments.has(comment.id) ? 'fill-mint-600' : ''}`} />
                      <span>{comment.likes}</span>
                    </button>
                    <button className="text-sm text-gray-600 hover:text-mint-600">
                      Reply
                    </button>
                    {post.author.id === 'USER_CURRENT' && !comment.isAccepted && (
                      <button className="text-sm text-green-600 hover:text-green-700">
                        Mark as Answer
                      </button>
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumDiscussion;
