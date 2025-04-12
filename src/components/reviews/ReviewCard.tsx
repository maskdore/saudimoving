'use client';

import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';
import { StarIcon } from '@heroicons/react/24/solid';
import { 
  HandThumbUpIcon, 
  HandThumbDownIcon, 
  ChatBubbleLeftIcon, 
  ChevronDownIcon, 
  ChevronUpIcon,
  PhotoIcon
} from '@heroicons/react/24/outline';
import { 
  HandThumbUpIcon as HandThumbUpSolidIcon, 
  HandThumbDownIcon as HandThumbDownSolidIcon 
} from '@heroicons/react/24/solid';
import ReplyForm from './ReplyForm';
import ReplyCard from './ReplyCard';
import LoginPrompt from './LoginPrompt';

interface Review {
  _id: string;
  user_id: string;
  company_id: string;
  city_id: string;
  rating: number;
  content: string;
  images?: string[];
  created_at: string;
  updated_at: string;
  status: 'pending' | 'approved' | 'rejected';
  reply_count: number;
  reaction_count: number;
  user?: {
    name: string;
    image?: string;
    role?: string;
  };
  reactions?: {
    like: number;
    dislike: number;
    userReaction?: 'like' | 'dislike' | null;
  };
}

interface Reply {
  _id: string;
  review_id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
  status: 'pending' | 'approved' | 'rejected';
  is_company_reply: boolean;
  user?: {
    name: string;
    image?: string;
    role?: string;
  };
}

interface ReviewCardProps {
  review: Review;
  onReaction: (reviewId: string, reactionType: 'like' | 'dislike', added: boolean, removed: boolean, previousType?: string) => void;
  onReplyAdded: (reviewId: string) => void;
}

export default function ReviewCard({ review, onReaction, onReplyAdded }: ReviewCardProps) {
  const { data: session, status } = useSession();
  
  const [showReplies, setShowReplies] = useState(false);
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [repliesLoaded, setRepliesLoaded] = useState(false);
  const [repliesLoading, setRepliesLoading] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  
  // Format date
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return format(date, 'PPP', { locale: ar });
    } catch (error) {
      return dateString;
    }
  };
  
  // Handle reaction click
  const handleReaction = async (type: 'like' | 'dislike') => {
    if (status !== 'authenticated') {
      setShowLoginPrompt(true);
      return;
    }
    
    try {
      const currentReaction = review.reactions?.userReaction;
      
      // Determine if we're adding or removing a reaction
      const isAdding = currentReaction !== type;
      const isRemoving = currentReaction === type;
      
      // Update UI optimistically
      onReaction(review._id, type, isAdding, isRemoving, currentReaction || undefined);
      
      // Send request to server
      const response = await fetch('/api/reactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          review_id: review._id,
          type,
          action: isAdding ? 'add' : 'remove'
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to update reaction');
      }
    } catch (error) {
      console.error('Error updating reaction:', error);
      // Revert UI change on error (would need to implement)
    }
  };
  
  // Toggle replies
  const toggleReplies = async () => {
    const newState = !showReplies;
    setShowReplies(newState);
    
    if (newState && !repliesLoaded && !repliesLoading) {
      await loadReplies();
    }
  };
  
  // Load replies
  const loadReplies = async () => {
    try {
      setRepliesLoading(true);
      
      const response = await fetch(`/api/reviews/${review._id}/replies`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch replies');
      }
      
      const data = await response.json();
      setReplies(data.replies || []);
      setRepliesLoaded(true);
    } catch (error) {
      console.error('Error fetching replies:', error);
    } finally {
      setRepliesLoading(false);
    }
  };
  
  // Handle reply button click
  const handleReplyClick = () => {
    if (status !== 'authenticated') {
      setShowLoginPrompt(true);
      return;
    }
    
    setShowReplyForm(true);
    
    // Load replies if not already loaded
    if (!repliesLoaded && !repliesLoading) {
      loadReplies();
    }
    
    // Show replies if hidden
    if (!showReplies) {
      setShowReplies(true);
    }
  };
  
  // Handle reply submission
  const handleReplySubmit = (newReply: Reply) => {
    setReplies(prev => [...prev, newReply]);
    setShowReplyForm(false);
    onReplyAdded(review._id);
  };
  
  // Handle image click
  const handleImageClick = (index: number) => {
    setSelectedImageIndex(index);
    setShowImageModal(true);
  };
  
  // Render stars
  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <StarIcon
            key={i}
            className={`h-4 w-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
          />
        ))}
      </div>
    );
  };
  
  return (
    <div className="border-b border-gray-200 pb-6 last:border-0">
      {/* Review Header */}
      <div className="flex items-center mb-3">
        <div className="flex-shrink-0 h-10 w-10 ml-3">
          {review.user?.image ? (
            <Image
              src={review.user.image}
              alt={review.user.name}
              width={40}
              height={40}
              className="rounded-full"
            />
          ) : (
            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-500 font-medium">
                {review.user?.name?.charAt(0) || 'U'}
              </span>
            </div>
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center">
            <div className="text-sm font-medium text-gray-900">
              {review.user?.name || 'مستخدم غير معروف'}
            </div>
            {review.user?.role === 'company' && (
              <span className="mr-2 px-2 py-0.5 text-xs bg-blue-100 text-blue-800 rounded-full">
                ممثل الشركة
              </span>
            )}
          </div>
          <div className="text-xs text-gray-500">
            {formatDate(review.created_at)}
          </div>
        </div>
        <div>
          {renderStars(review.rating)}
        </div>
      </div>
      
      {/* Review Content */}
      <div className="mb-4">
        <p className="text-gray-800 whitespace-pre-line">{review.content}</p>
      </div>
      
      {/* Review Images */}
      {review.images && review.images.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {review.images.map((image, index) => (
            <button
              key={index}
              onClick={() => handleImageClick(index)}
              className="relative h-20 w-20 overflow-hidden rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <Image
                src={image}
                alt={`صورة ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
      
      {/* Review Actions */}
      <div className="flex items-center mt-4">
        {/* Like Button */}
        <button
          onClick={() => handleReaction('like')}
          className={`flex items-center ml-4 text-sm ${
            review.reactions?.userReaction === 'like'
              ? 'text-primary font-medium'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          aria-label="إعجاب"
        >
          {review.reactions?.userReaction === 'like' ? (
            <HandThumbUpSolidIcon className="h-5 w-5 ml-1" />
          ) : (
            <HandThumbUpIcon className="h-5 w-5 ml-1" />
          )}
          <span>{review.reactions?.like || 0}</span>
        </button>
        
        {/* Dislike Button */}
        <button
          onClick={() => handleReaction('dislike')}
          className={`flex items-center ml-4 text-sm ${
            review.reactions?.userReaction === 'dislike'
              ? 'text-red-500 font-medium'
              : 'text-gray-500 hover:text-gray-700'
          }`}
          aria-label="عدم إعجاب"
        >
          {review.reactions?.userReaction === 'dislike' ? (
            <HandThumbDownSolidIcon className="h-5 w-5 ml-1" />
          ) : (
            <HandThumbDownIcon className="h-5 w-5 ml-1" />
          )}
          <span>{review.reactions?.dislike || 0}</span>
        </button>
        
        {/* Reply Button */}
        <button
          onClick={handleReplyClick}
          className="flex items-center ml-4 text-sm text-gray-500 hover:text-gray-700"
          aria-label="رد"
        >
          <ChatBubbleLeftIcon className="h-5 w-5 ml-1" />
          <span>رد</span>
        </button>
        
        {/* Show Replies Button */}
        {review.reply_count > 0 && (
          <button
            onClick={toggleReplies}
            className="flex items-center text-sm text-primary hover:text-primary-dark"
            aria-label={showReplies ? 'إخفاء الردود' : 'عرض الردود'}
          >
            {showReplies ? (
              <>
                <ChevronUpIcon className="h-5 w-5 ml-1" />
                <span>إخفاء الردود ({review.reply_count})</span>
              </>
            ) : (
              <>
                <ChevronDownIcon className="h-5 w-5 ml-1" />
                <span>عرض الردود ({review.reply_count})</span>
              </>
            )}
          </button>
        )}
      </div>
      
      {/* Replies Section */}
      {showReplies && (
        <div className="mt-4 pr-6 border-r border-gray-200">
          {/* Loading State */}
          {repliesLoading && (
            <div className="py-4 text-center text-gray-500">
              <div className="inline-block animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
              <span className="mr-2">جاري تحميل الردود...</span>
            </div>
          )}
          
          {/* Replies List */}
          {!repliesLoading && replies.length === 0 ? (
            <div className="py-4 text-center text-gray-500">
              <p>لا توجد ردود بعد</p>
            </div>
          ) : (
            <div className="space-y-4">
              {replies.map(reply => (
                <ReplyCard key={reply._id} reply={reply} />
              ))}
            </div>
          )}
          
          {/* Reply Form */}
          {showReplyForm && (
            <div className="mt-4">
              <ReplyForm
                reviewId={review._id}
                onSubmit={handleReplySubmit}
                onCancel={() => setShowReplyForm(false)}
              />
            </div>
          )}
        </div>
      )}
      
      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <LoginPrompt onClose={() => setShowLoginPrompt(false)} />
      )}
      
      {/* Image Modal */}
      {showImageModal && review.images && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute top-2 left-2 z-10 bg-black bg-opacity-50 rounded-full p-2 text-white hover:bg-opacity-70"
              aria-label="إغلاق"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="relative h-[80vh] w-full">
              <Image
                src={review.images[selectedImageIndex]}
                alt={`صورة ${selectedImageIndex + 1}`}
                fill
                className="object-contain"
              />
            </div>
            
            {review.images.length > 1 && (
              <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2 space-x-reverse">
                {review.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`h-2 w-2 rounded-full ${
                      index === selectedImageIndex ? 'bg-white' : 'bg-gray-400'
                    }`}
                    aria-label={`عرض الصورة ${index + 1}`}
                    title={`عرض الصورة ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
