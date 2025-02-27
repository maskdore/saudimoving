import { ObjectId } from 'mongodb';

export interface Review {
  _id?: string | ObjectId;
  user_id: string;
  company_id: string;
  city_id: string;
  rating: number;
  content: string;
  images?: string[];
  status: 'pending' | 'approved' | 'rejected';
  engagement_score: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ReviewWithUser extends Review {
  user: {
    name: string;
    image?: string;
  };
  replyCount: number;
  reactionCount: number;
}

export interface ReviewSummary {
  company_id: string;
  city_id: string;
  averageRating: number;
  totalReviews: number;
  ratingDistribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

// Calculate engagement score based on various factors
export function calculateEngagementScore(review: Partial<Review>, replyCount: number, reactionCount: number): number {
  const baseScore = 10; // Base score for a review
  const ratingFactor = ((review.rating || 3) / 5) * 5; // 0-5 points based on rating
  const contentLengthFactor = review.content ? Math.min(review.content.length / 100, 10) : 0; // 0-10 points based on content length
  const imagesFactor = (review.images?.length || 0) * 5; // 5 points per image
  const replyFactor = replyCount * 3; // 3 points per reply
  const reactionFactor = reactionCount * 1; // 1 point per reaction
  
  // Time decay factor - newer reviews get higher scores
  const ageInDays = review.createdAt 
    ? Math.max(0, (Date.now() - review.createdAt.getTime()) / (1000 * 60 * 60 * 24))
    : 30;
  const timeFactor = Math.max(0, 30 - ageInDays) / 30; // 0-1 factor, decaying over 30 days
  
  const totalScore = (
    baseScore +
    ratingFactor +
    contentLengthFactor +
    imagesFactor +
    replyFactor +
    reactionFactor
  ) * (0.7 + (0.3 * timeFactor)); // Apply time decay
  
  return Math.round(totalScore * 10) / 10; // Round to 1 decimal place
}
