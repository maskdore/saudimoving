'use client';

import React from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { StarIcon as StarOutlineIcon } from '@heroicons/react/24/outline';

interface ReviewSummaryProps {
  averageRating: number;
  totalReviews: number;
  ratingCounts: Record<number, number>;
}

export default function ReviewSummary({ 
  averageRating, 
  totalReviews, 
  ratingCounts 
}: ReviewSummaryProps) {
  // Format average rating to one decimal place
  const formattedRating = averageRating.toFixed(1);
  
  // Calculate percentage for each rating
  const getPercentage = (count: number) => {
    if (totalReviews === 0) return 0;
    return Math.round((count / totalReviews) * 100);
  };
  
  // Render stars
  const renderStars = (rating: number) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <span key={i}>
            {i < Math.floor(rating) ? (
              <StarIcon className="h-5 w-5 text-yellow-400" />
            ) : i < Math.ceil(rating) && i > Math.floor(rating) ? (
              <div className="relative">
                <StarOutlineIcon className="h-5 w-5 text-gray-300" />
                <div 
                  className="absolute inset-0 overflow-hidden" 
                  style={{ width: `${(rating % 1) * 100}%` }}
                >
                  <StarIcon className="h-5 w-5 text-yellow-400" />
                </div>
              </div>
            ) : (
              <StarOutlineIcon className="h-5 w-5 text-gray-300" />
            )}
          </span>
        ))}
      </div>
    );
  };
  
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Average Rating */}
        <div className="flex flex-col items-center justify-center">
          <div className="text-4xl font-bold text-primary mb-2">
            {formattedRating}
          </div>
          <div className="mb-2">
            {renderStars(averageRating)}
          </div>
          <div className="text-sm text-gray-600">
            {totalReviews} {totalReviews === 1 ? 'تقييم' : 'تقييمات'}
          </div>
        </div>
        
        {/* Rating Bars */}
        <div className="md:col-span-2">
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map(rating => (
              <div key={rating} className="flex items-center">
                <div className="w-12 text-sm text-gray-600 ml-2">
                  {rating} {rating === 1 ? 'نجمة' : 'نجوم'}
                </div>
                <div className="flex-1 h-4 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-yellow-400 rounded-full"
                    style={{ width: `${getPercentage(ratingCounts[rating] || 0)}%` }}
                  ></div>
                </div>
                <div className="w-12 text-sm text-gray-600 mr-2 text-left">
                  {ratingCounts[rating] || 0}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {totalReviews === 0 && (
        <div className="text-center mt-4 text-gray-500">
          لا توجد تقييمات بعد. كن أول من يقيم!
        </div>
      )}
    </div>
  );
}
