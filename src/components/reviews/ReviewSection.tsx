'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import ReviewCard from './ReviewCard';
import ReviewForm from './ReviewForm';
import LoginPrompt from './LoginPrompt';
import ReviewSummary from './ReviewSummary';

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

interface ReviewSectionProps {
  companyId?: string;
  cityId?: string;
  companyName?: string;
  cityName?: string;
}

export default function ReviewSection({ 
  companyId, 
  cityId, 
  companyName, 
  cityName 
}: ReviewSectionProps) {
  const { data: session, status } = useSession();
  
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [sort, setSort] = useState<'recent' | 'rating' | 'engagement'>('recent');
  const [summaryData, setSummaryData] = useState<{
    averageRating: number;
    totalReviews: number;
    ratingCounts: Record<number, number>;
  }>({
    averageRating: 0,
    totalReviews: 0,
    ratingCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
  });
  
  // Load reviews
  useEffect(() => {
    loadReviews();
    loadSummary();
  }, [companyId, cityId, page, sort]);
  
  // Load reviews from API
  const loadReviews = async () => {
    try {
      setLoading(true);
      
      // Build query parameters
      const params = new URLSearchParams();
      if (companyId) params.append('company_id', companyId);
      if (cityId) params.append('city_id', cityId);
      params.append('page', page.toString());
      params.append('limit', '5');
      params.append('sort', sort);
      
      // Fetch reviews
      const response = await fetch(`/api/reviews?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch reviews');
      }
      
      const data = await response.json();
      
      setReviews(data.reviews || []);
      setTotalPages(data.pagination?.pages || 1);
    } catch (err) {
      console.error('Error loading reviews:', err);
      setError(err instanceof Error ? err.message : 'حدث خطأ أثناء تحميل التقييمات');
    } finally {
      setLoading(false);
    }
  };
  
  // Load summary data
  const loadSummary = async () => {
    try {
      // Build query parameters
      const params = new URLSearchParams();
      if (companyId) params.append('company_id', companyId);
      if (cityId) params.append('city_id', cityId);
      
      // Fetch summary
      const response = await fetch(`/api/reviews/summary?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch review summary');
      }
      
      const data = await response.json();
      
      setSummaryData(data);
    } catch (err) {
      console.error('Error loading review summary:', err);
      // Don't set error state here to avoid blocking the entire component
    }
  };
  
  // Handle review submission
  const handleReviewSubmit = (newReview: Review) => {
    // Add new review to the list if it's approved
    if (newReview.status === 'approved') {
      setReviews(prev => [newReview, ...prev]);
    }
    
    // Hide review form
    setShowReviewForm(false);
    
    // Reload summary
    loadSummary();
  };
  
  // Handle reaction
  const handleReaction = (
    reviewId: string, 
    reactionType: 'like' | 'dislike', 
    added: boolean, 
    removed: boolean,
    previousType?: string
  ) => {
    // Update reviews optimistically
    setReviews(prev => 
      prev.map(review => {
        if (review._id === reviewId) {
          const reactions = { ...(review.reactions || { like: 0, dislike: 0 }) };
          
          // Handle adding reaction
          if (added) {
            // Increment the new reaction type
            reactions[reactionType] = (reactions[reactionType] || 0) + 1;
            
            // If changing from a different reaction, decrement the previous type
            if (previousType && previousType !== reactionType) {
              reactions[previousType as 'like' | 'dislike'] = Math.max(
                (reactions[previousType as 'like' | 'dislike'] || 0) - 1, 
                0
              );
            }
            
            // Update user reaction
            reactions.userReaction = reactionType;
          }
          
          // Handle removing reaction
          if (removed) {
            // Decrement the reaction type
            reactions[reactionType] = Math.max((reactions[reactionType] || 0) - 1, 0);
            
            // Clear user reaction
            reactions.userReaction = null;
          }
          
          return { ...review, reactions };
        }
        return review;
      })
    );
  };
  
  // Handle reply added
  const handleReplyAdded = (reviewId: string) => {
    // Update review reply count
    setReviews(prev => 
      prev.map(review => {
        if (review._id === reviewId) {
          return { 
            ...review, 
            reply_count: review.reply_count + 1 
          };
        }
        return review;
      })
    );
  };
  
  // Handle write review button click
  const handleWriteReviewClick = () => {
    if (status === 'authenticated') {
      setShowReviewForm(true);
    } else {
      setShowLoginPrompt(true);
    }
  };
  
  // Check if user has already reviewed
  const hasUserReviewed = () => {
    if (!session?.user?.id) return false;
    
    return reviews.some(review => review.user_id === session.user.id);
  };
  
  return (
    <section className="py-8">
      <h2 className="text-2xl font-bold text-primary mb-6">
        تقييمات ومراجعات {companyName || cityName}
      </h2>
      
      {/* Review Summary */}
      <div className="mb-8">
        <ReviewSummary 
          averageRating={summaryData.averageRating}
          totalReviews={summaryData.totalReviews}
          ratingCounts={summaryData.ratingCounts}
        />
      </div>
      
      {/* Write Review Button */}
      {!showReviewForm && !hasUserReviewed() && (
        <div className="mb-8">
          <button
            onClick={handleWriteReviewClick}
            className="px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
          >
            كتابة تقييم
          </button>
        </div>
      )}
      
      {/* Review Form */}
      {showReviewForm && (
        <div className="mb-8">
          <ReviewForm
            companyId={companyId}
            cityId={cityId}
            companyName={companyName}
            cityName={cityName}
            onSubmit={handleReviewSubmit}
            onCancel={() => setShowReviewForm(false)}
          />
        </div>
      )}
      
      {/* Sort Controls */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold">
          {reviews.length > 0 ? 'التقييمات' : 'لا توجد تقييمات حتى الآن'}
        </h3>
        
        <div className="flex items-center">
          <span className="text-sm text-gray-600 ml-2">ترتيب حسب:</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as any)}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="ترتيب التقييمات"
            title="ترتيب التقييمات"
          >
            <option value="recent">الأحدث</option>
            <option value="rating">التقييم</option>
            <option value="engagement">التفاعل</option>
          </select>
        </div>
      </div>
      
      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 mb-6">
          <p>{error}</p>
        </div>
      )}
      
      {/* Loading State */}
      {loading && (
        <div className="py-8 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="mt-2 text-gray-600">جاري تحميل التقييمات...</p>
        </div>
      )}
      
      {/* Reviews List */}
      {!loading && reviews.length > 0 && (
        <div className="space-y-8">
          {reviews.map(review => (
            <ReviewCard
              key={review._id}
              review={review}
              onReaction={handleReaction}
              onReplyAdded={handleReplyAdded}
            />
          ))}
        </div>
      )}
      
      {/* Empty State */}
      {!loading && reviews.length === 0 && !error && (
        <div className="py-8 text-center bg-gray-50 rounded-lg">
          <p className="text-gray-600">لا توجد تقييمات حتى الآن. كن أول من يكتب تقييماً!</p>
        </div>
      )}
      
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex justify-center">
          <nav className="flex items-center space-x-2 space-x-reverse">
            <button
              onClick={() => setPage(p => Math.max(p - 1, 1))}
              disabled={page === 1}
              className="px-3 py-1 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              السابق
            </button>
            
            <div className="flex items-center space-x-1 space-x-reverse">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`px-3 py-1 rounded-md ${
                    p === page
                      ? 'bg-primary text-white'
                      : 'border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setPage(p => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
              className="px-3 py-1 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              التالي
            </button>
          </nav>
        </div>
      )}
      
      {/* Login Prompt Modal */}
      {showLoginPrompt && (
        <LoginPrompt onClose={() => setShowLoginPrompt(false)} />
      )}
    </section>
  );
}
