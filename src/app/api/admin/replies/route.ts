import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/database';
import { getCurrentUser, requireAuth } from '@/lib/auth-utils';
import { ObjectId } from 'mongodb';

// GET /api/admin/replies - Get replies for admin management
export async function GET(req: NextRequest) {
  // Check authentication with admin role requirement
  const authError = await requireAuth(req, ['admin', 'super_admin']);
  if (authError) return authError;
  
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized: User not found' },
        { status: 401 }
      );
    }
    
    const url = new URL(req.url);
    const status = url.searchParams.get('status') as 'pending' | 'approved' | 'rejected' | undefined;
    const reviewId = url.searchParams.get('review_id');
    const userId = url.searchParams.get('user_id');
    const isCompanyReply = url.searchParams.get('is_company_reply') === 'true' ? true : 
                          url.searchParams.get('is_company_reply') === 'false' ? false : undefined;
    const limit = parseInt(url.searchParams.get('limit') || '20');
    const page = parseInt(url.searchParams.get('page') || '1');
    const skip = (page - 1) * limit;
    
    // Build query based on parameters
    const query: any = {};
    
    if (status) query.status = status;
    if (reviewId) query.review_id = reviewId;
    if (userId) query.user_id = userId;
    if (isCompanyReply !== undefined) query.is_company_reply = isCompanyReply;
    
    // Connect to database
    const { db } = await connectToDatabase('replies');
    const repliesCollection = db.collection('replies');
    const usersCollection = db.collection('users');
    
    // Get total count for pagination
    const totalCount = await repliesCollection.countDocuments(query);
    
    // Get pending count for dashboard
    const pendingCount = await repliesCollection.countDocuments({ status: 'pending' });
    
    // Get replies with pagination, sorted by creation date (newest first)
    const replies = await repliesCollection
      .find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();
    
    // Get user information for each reply
    const repliesWithUsers = await Promise.all(
      replies.map(async (reply: any) => {
        const user = await usersCollection.findOne({ _id: new ObjectId(reply.user_id) });
        
        // Get reaction count
        const reactionsCollection = db.collection('reactions');
        const reactionCount = await reactionsCollection.countDocuments({ 
          content_id: reply._id.toString(),
          content_type: 'reply'
        });
        
        // Get review information
        const reviewsCollection = db.collection('reviews');
        const review = await reviewsCollection.findOne({ _id: new ObjectId(reply.review_id) });
        
        return {
          ...reply,
          user: {
            name: user?.name || 'مستخدم',
            email: user?.email,
            image: user?.image
          },
          reactionCount,
          review: review ? {
            _id: review._id,
            content: review.content.substring(0, 100) + (review.content.length > 100 ? '...' : ''),
            rating: review.rating
          } : null
        };
      })
    );
    
    return NextResponse.json({
      replies: repliesWithUsers,
      pendingCount,
      pagination: {
        total: totalCount,
        page,
        limit,
        pages: Math.ceil(totalCount / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching replies for admin:', error);
    return NextResponse.json(
      { error: 'Failed to fetch replies' },
      { status: 500 }
    );
  }
}

// PUT /api/admin/replies - Update reply status (approve/reject)
export async function PUT(req: NextRequest) {
  // Check authentication with admin role requirement
  const authError = await requireAuth(req, ['admin', 'super_admin']);
  if (authError) return authError;
  
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized: User not found' },
        { status: 401 }
      );
    }
    
    const data = await req.json();
    
    // Validate required fields
    if (!data.reply_id || !data.status) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Validate status
    if (!['approved', 'rejected'].includes(data.status)) {
      return NextResponse.json(
        { error: 'Invalid status. Must be "approved" or "rejected"' },
        { status: 400 }
      );
    }
    
    // Connect to database
    const { db } = await connectToDatabase('replies');
    const repliesCollection = db.collection('replies');
    
    // Get reply
    const replyId = data.reply_id;
    if (!ObjectId.isValid(replyId)) {
      return NextResponse.json(
        { error: 'Invalid reply ID' },
        { status: 400 }
      );
    }
    
    const reply = await repliesCollection.findOne({ _id: new ObjectId(replyId) });
    
    if (!reply) {
      return NextResponse.json(
        { error: 'Reply not found' },
        { status: 404 }
      );
    }
    
    // Update reply status
    await repliesCollection.updateOne(
      { _id: new ObjectId(replyId) },
      { $set: { 
        status: data.status,
        updatedAt: new Date()
      }}
    );
    
    // Log admin action
    const adminLogsCollection = db.collection('admin_logs');
    await adminLogsCollection.insertOne({
      admin_id: user.id,
      action_type: data.status === 'approved' ? 'reply_approve' : 'reply_reject',
      content_id: replyId,
      content_type: 'reply',
      reason: data.reason,
      previous_state: reply,
      new_state: { ...reply, status: data.status },
      createdAt: new Date()
    });
    
    // If approved, update review engagement score
    if (data.status === 'approved') {
      await updateReviewEngagementScore(reply.review_id);
    }
    
    // Create notification for reply owner
    const notificationsCollection = db.collection('notifications');
    await notificationsCollection.insertOne({
      user_id: reply.user_id,
      type: data.status === 'approved' ? 'reply_approved' : 'reply_rejected',
      content_id: replyId,
      content_type: 'reply',
      message: data.status === 'approved' 
        ? 'تمت الموافقة على ردك'
        : `تم رفض ردك: ${data.reason || 'مخالفة للشروط'}`,
      is_read: false,
      createdAt: new Date()
    });
    
    return NextResponse.json({
      message: `Reply ${data.status === 'approved' ? 'approved' : 'rejected'} successfully`,
      reply_id: replyId
    });
  } catch (error) {
    console.error('Error updating reply status:', error);
    return NextResponse.json(
      { error: 'Failed to update reply status' },
      { status: 500 }
    );
  }
}

// Helper function to update review engagement score
async function updateReviewEngagementScore(reviewId: string) {
  try {
    const { db } = await connectToDatabase('reviews');
    const reviewsCollection = db.collection('reviews');
    
    // Get review
    const review = await reviewsCollection.findOne({ _id: new ObjectId(reviewId) });
    
    if (!review) {
      return;
    }
    
    // Get reply count
    const repliesCollection = db.collection('replies');
    const replyCount = await repliesCollection.countDocuments({ 
      review_id: reviewId,
      status: 'approved'
    });
    
    // Get reaction count
    const reactionsCollection = db.collection('reactions');
    const reactionCount = await reactionsCollection.countDocuments({ 
      content_id: reviewId,
      content_type: 'review'
    });
    
    // Calculate new engagement score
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
    
    const engagementScore = Math.round(totalScore * 10) / 10; // Round to 1 decimal place
    
    // Update review
    await reviewsCollection.updateOne(
      { _id: new ObjectId(reviewId) },
      { $set: { engagement_score: engagementScore } }
    );
  } catch (error) {
    console.error('Error updating review engagement score:', error);
  }
}
