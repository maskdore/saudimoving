import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/database';
import { getCurrentUser, requireAuth, moderateContent, hasPermission } from '@/lib/auth-utils';
import { ObjectId } from 'mongodb';

// Generate static params for all review IDs
export async function generateStaticParams() {
  try {
    // Connect to database
    const { db } = await connectToDatabase('reviews');
    
    // Get all review IDs
    const reviews = await db.collection('reviews')
      .find({})
      .project({ _id: 1 })
      .limit(1000) // Limit to 1000 reviews to avoid too many static pages
      .toArray();
    
    return reviews.map((review) => ({
      reviewId: review._id.toString(),
    }));
  } catch (error) {
    console.error('Error generating static params for reviews:', error);
    return [];
  }
}

// GET /api/reviews/[reviewId] - Get a specific review
export async function GET(
  req: NextRequest,
  { params }: { params: { reviewId: string } }
) {
  try {
    const reviewId = params.reviewId;
    
    if (!reviewId || !ObjectId.isValid(reviewId)) {
      return NextResponse.json(
        { error: 'Invalid review ID' },
        { status: 400 }
      );
    }
    
    // Connect to database
    const { db } = await connectToDatabase('reviews');
    const reviewsCollection = db.collection('reviews');
    const usersCollection = db.collection('users');
    
    // Get review
    const review = await reviewsCollection.findOne({ _id: new ObjectId(reviewId) });
    
    if (!review) {
      return NextResponse.json(
        { error: 'Review not found' },
        { status: 404 }
      );
    }
    
    // Get user information
    const user = await usersCollection.findOne({ _id: new ObjectId(review.user_id) });
    
    // Get reply count
    const repliesCollection = db.collection('replies');
    let replyCount = 0;
    let reactionCount = 0;

    try {
      replyCount = await repliesCollection.countDocuments({ review_id: reviewId });
    } catch (error) {
      console.error(`Error counting replies for review ${reviewId}:`, error);
    }

    // Get reaction count
    const reactionsCollection = db.collection('reactions');

    try {
      reactionCount = await reactionsCollection.countDocuments({
        content_id: reviewId,
        content_type: 'review'
      });
    } catch (error) {
      console.error(`Error counting reactions for review ${reviewId}:`, error);
    }
    
    // Get review images
    const reviewImagesCollection = db.collection('review_images');
    const images = await reviewImagesCollection
      .find({ 
        review_id: reviewId,
        status: 'approved'
      })
      .toArray();
    
    // Get replies
    const replies = await repliesCollection
      .find({ 
        review_id: reviewId,
        status: 'approved'
      })
      .sort({ createdAt: 1 })
      .toArray();
    
    // Get user information for each reply
    const repliesWithUsers = await Promise.all(
      replies.map(async (reply: any) => {
        const replyUser = await usersCollection.findOne({ _id: new ObjectId(reply.user_id) });
        
        // Get reaction count for reply
        const replyReactionCount = await reactionsCollection.countDocuments({ 
          content_id: reply._id.toString(),
          content_type: 'reply'
        });
        
        return {
          ...reply,
          user: {
            name: replyUser?.name || 'مستخدم',
            image: replyUser?.image
          },
          reactionCount: replyReactionCount
        };
      })
    );
    
    // Combine all data
    const reviewWithDetails = {
      ...review,
      user: {
        name: user?.name || 'مستخدم',
        image: user?.image
      },
      replyCount,
      reactionCount,
      images: images.map((img: any) => ({
        url: img.url,
        thumbnail_url: img.thumbnail_url
      })),
      replies: repliesWithUsers
    };
    
    return NextResponse.json(reviewWithDetails);
  } catch (error) {
    console.error('Error fetching review:', error);
    return NextResponse.json(
      { error: 'Failed to fetch review' },
      { status: 500 }
    );
  }
}

// PUT /api/reviews/[reviewId] - Update a review
export async function PUT(
  req: NextRequest,
  { params }: { params: { reviewId: string } }
) {
  // Check authentication
  const authError = await requireAuth(req);
  if (authError) return authError;
  
  try {
    const reviewId = params.reviewId;
    
    if (!reviewId || !ObjectId.isValid(reviewId)) {
      return NextResponse.json(
        { error: 'Invalid review ID' },
        { status: 400 }
      );
    }
    
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized: User not found' },
        { status: 401 }
      );
    }
    
    // Connect to database
    const { db } = await connectToDatabase('reviews');
    const reviewsCollection = db.collection('reviews');
    
    // Get review
    const review = await reviewsCollection.findOne({ _id: new ObjectId(reviewId) });
    
    if (!review) {
      return NextResponse.json(
        { error: 'Review not found' },
        { status: 404 }
      );
    }
    
    // Check if user has permission to update this review
    const hasEditPermission = await hasPermission(user.id, review.user_id, user.role);
    if (!hasEditPermission) {
      return NextResponse.json(
        { error: 'Forbidden: You do not have permission to update this review' },
        { status: 403 }
      );
    }
    
    const data = await req.json();
    
    // Validate required fields
    if (!data.rating || !data.content) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Validate rating
    if (data.rating < 1 || data.rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }
    
    // Check for offensive content
    const contentModeration = moderateContent(data.content);
    if (contentModeration.isOffensive) {
      return NextResponse.json(
        { error: 'Content moderation failed', reason: contentModeration.reason },
        { status: 400 }
      );
    }
    
    // Update review
    const updateData: any = {
      rating: data.rating,
      content: data.content,
      status: user.role === 'admin' || user.role === 'super_admin' ? data.status || review.status : 'pending', // Only admins can directly set status
      updatedAt: new Date()
    };
    
    // Recalculate engagement score
    const repliesCollection = db.collection('replies');
    const replyCount = await repliesCollection.countDocuments({ review_id: reviewId });
    
    const reactionsCollection = db.collection('reactions');
    const reactionCount = await reactionsCollection.countDocuments({ 
      content_id: reviewId,
      content_type: 'review'
    });
    
    updateData.engagement_score = calculateEngagementScore(
      { ...review, ...updateData },
      replyCount,
      reactionCount
    );
    
    await reviewsCollection.updateOne(
      { _id: new ObjectId(reviewId) },
      { $set: updateData }
    );
    
    // Update company rating summary
    await updateCompanyRatingSummary(review.company_id, review.city_id);
    
    return NextResponse.json({
      message: 'Review updated successfully and pending approval',
      review_id: reviewId
    });
  } catch (error) {
    console.error('Error updating review:', error);
    return NextResponse.json(
      { error: 'Failed to update review' },
      { status: 500 }
    );
  }
}

// DELETE /api/reviews/[reviewId] - Delete a review
export async function DELETE(
  req: NextRequest,
  { params }: { params: { reviewId: string } }
) {
  // Check authentication
  const authError = await requireAuth(req);
  if (authError) return authError;
  
  try {
    const reviewId = params.reviewId;
    
    if (!reviewId || !ObjectId.isValid(reviewId)) {
      return NextResponse.json(
        { error: 'Invalid review ID' },
        { status: 400 }
      );
    }
    
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized: User not found' },
        { status: 401 }
      );
    }
    
    // Connect to database
    const { db } = await connectToDatabase('reviews');
    const reviewsCollection = db.collection('reviews');
    
    // Get review
    const review = await reviewsCollection.findOne({ _id: new ObjectId(reviewId) });
    
    if (!review) {
      return NextResponse.json(
        { error: 'Review not found' },
        { status: 404 }
      );
    }
    
    // Check if user has permission to delete this review
    const hasDeletePermission = await hasPermission(user.id, review.user_id, user.role);
    if (!hasDeletePermission) {
      return NextResponse.json(
        { error: 'Forbidden: You do not have permission to delete this review' },
        { status: 403 }
      );
    }
    
    // Delete review
    await reviewsCollection.deleteOne({ _id: new ObjectId(reviewId) });
    
    // Delete associated images
    const reviewImagesCollection = db.collection('review_images');
    await reviewImagesCollection.deleteMany({ review_id: reviewId });
    
    // Delete associated replies
    const repliesCollection = db.collection('replies');
    await repliesCollection.deleteMany({ review_id: reviewId });
    
    // Delete associated reactions
    const reactionsCollection = db.collection('reactions');
    await reactionsCollection.deleteMany({ 
      content_id: reviewId,
      content_type: 'review'
    });
    
    // Update company rating summary
    await updateCompanyRatingSummary(review.company_id, review.city_id);
    
    // Log admin action if admin is deleting
    if (user.role === 'admin' || user.role === 'super_admin') {
      const adminLogsCollection = db.collection('admin_logs');
      await adminLogsCollection.insertOne({
        admin_id: user.id,
        action_type: 'content_delete',
        content_id: reviewId,
        content_type: 'review',
        previous_state: review,
        createdAt: new Date()
      });
    }
    
    return NextResponse.json({
      message: 'Review deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting review:', error);
    return NextResponse.json(
      { error: 'Failed to delete review' },
      { status: 500 }
    );
  }
}

// Helper function to calculate engagement score
function calculateEngagementScore(review: any, replyCount: number, reactionCount: number): number {
  const baseScore = 10; // Base score for a review
  const ratingFactor = ((review.rating || 3) / 5) * 5; // 0-5 points based on rating
  const contentLengthFactor = review.content ? Math.min(review.content.length / 100, 10) : 0; // 0-10 points based on content length
  const imagesFactor = (review.images?.length || 0) * 5; // 5 points per image
  const replyFactor = replyCount * 3; // 3 points per reply
  const reactionFactor = reactionCount * 1; // 1 point per reaction
  
  // Time decay factor - newer reviews get higher scores
  const ageInDays = review.createdAt 
    ? Math.max(0, (Date.now() - new Date(review.createdAt).getTime()) / (1000 * 60 * 60 * 24))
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

// Helper function to update company rating summary
async function updateCompanyRatingSummary(companyId: string, cityId: string) {
  try {
    const { db } = await connectToDatabase('reviews');
    const reviewsCollection = db.collection('reviews');
    const reviewSummaryCollection = db.collection('review_summaries');
    
    // Get all approved reviews for this company in this city
    const reviews = await reviewsCollection
      .find({ 
        company_id: companyId, 
        city_id: cityId,
        status: 'approved'
      })
      .toArray();
    
    // Calculate average rating and distribution
    const totalReviews = reviews.length;
    
    if (totalReviews === 0) {
      // No approved reviews, delete summary if it exists
      await reviewSummaryCollection.deleteOne({ company_id: companyId, city_id: cityId });
      return;
    }
    
    const sumRatings = reviews.reduce((sum: number, review: any) => sum + review.rating, 0);
    const averageRating = totalReviews > 0 ? sumRatings / totalReviews : 0;
    
    // Calculate rating distribution
    const ratingDistribution = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0
    };
    
    reviews.forEach((review: any) => {
      ratingDistribution[review.rating as 1|2|3|4|5]++;
    });
    
    // Update or create summary
    await reviewSummaryCollection.updateOne(
      { company_id: companyId, city_id: cityId },
      {
        $set: {
          averageRating,
          totalReviews,
          ratingDistribution,
          updatedAt: new Date()
        }
      },
      { upsert: true }
    );
  } catch (error) {
    console.error('Error updating company rating summary:', error);
  }
}
