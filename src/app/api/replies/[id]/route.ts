import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/database';
import { getCurrentUser, requireAuth, moderateContent, hasPermission } from '@/lib/auth-utils';
import { ObjectId } from 'mongodb';

// Generate static params for all reply IDs
export async function generateStaticParams() {
  try {
    // Connect to database
    const { db } = await connectToDatabase('replies');
    
    // Get all reply IDs
    const replies = await db.collection('replies')
      .find({})
      .project({ _id: 1 })
      .limit(1000) // Limit to 1000 replies to avoid too many static pages
      .toArray();
    
    return replies.map((reply) => ({
      id: reply._id.toString(),
    }));
  } catch (error) {
    console.error('Error generating static params for replies:', error);
    return [];
  }
}

// GET /api/replies/[id] - Get a specific reply
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const replyId = params.id;
    
    if (!replyId || !ObjectId.isValid(replyId)) {
      return NextResponse.json(
        { error: 'Invalid reply ID' },
        { status: 400 }
      );
    }
    
    // Connect to database
    const { db } = await connectToDatabase('replies');
    const repliesCollection = db.collection('replies');
    const usersCollection = db.collection('users');
    
    // Get reply
    const reply = await repliesCollection.findOne({ _id: new ObjectId(replyId) });
    
    if (!reply) {
      return NextResponse.json(
        { error: 'Reply not found' },
        { status: 404 }
      );
    }
    
    // Get user information
    const user = await usersCollection.findOne({ _id: new ObjectId(reply.user_id) });
    
    // Get reaction count
    const reactionsCollection = db.collection('reactions');
    let reactionCount = 0;
    try {
      reactionCount = await reactionsCollection.countDocuments({
        content_id: replyId,
        content_type: 'reply'
      });
    } catch (error) {
      console.error(`Error counting reactions for reply ${replyId}:`, error);
    }
    
    // Combine data
    const replyWithDetails = {
      ...reply,
      user: {
        name: user?.name || 'مستخدم',
        image: user?.image
      },
      reactionCount
    };
    
    return NextResponse.json(replyWithDetails);
  } catch (error) {
    console.error('Error fetching reply:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reply' },
      { status: 500 }
    );
  }
}

// PUT /api/replies/[id] - Update a reply
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  // Check authentication
  const authError = await requireAuth(req);
  if (authError) return authError;
  
  try {
    const replyId = params.id;
    
    if (!replyId || !ObjectId.isValid(replyId)) {
      return NextResponse.json(
        { error: 'Invalid reply ID' },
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
    const { db } = await connectToDatabase('replies');
    const repliesCollection = db.collection('replies');
    
    // Get reply
    const reply = await repliesCollection.findOne({ _id: new ObjectId(replyId) });
    
    if (!reply) {
      return NextResponse.json(
        { error: 'Reply not found' },
        { status: 404 }
      );
    }
    
    // Check if user has permission to update this reply
    const hasEditPermission = await hasPermission(user.id, reply.user_id, user.role);
    if (!hasEditPermission) {
      return NextResponse.json(
        { error: 'Forbidden: You do not have permission to update this reply' },
        { status: 403 }
      );
    }
    
    const data = await req.json();
    
    // Validate required fields
    if (!data.content) {
      return NextResponse.json(
        { error: 'Missing required fields' },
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
    
    // Update reply
    const updateData: any = {
      content: data.content,
      status: user.role === 'admin' || user.role === 'super_admin' ? data.status || reply.status : 'pending', // Only admins can directly set status
      updatedAt: new Date()
    };
    
    await repliesCollection.updateOne(
      { _id: new ObjectId(replyId) },
      { $set: updateData }
    );
    
    // Log admin action if admin is updating status
    if ((user.role === 'admin' || user.role === 'super_admin') && data.status && data.status !== reply.status) {
      const adminLogsCollection = db.collection('admin_logs');
      await adminLogsCollection.insertOne({
        admin_id: user.id,
        action_type: data.status === 'approved' ? 'reply_approve' : 'reply_reject',
        content_id: replyId,
        content_type: 'reply',
        reason: data.reason,
        previous_state: reply,
        new_state: { ...reply, ...updateData },
        createdAt: new Date()
      });
      
      // If reply is now approved, update review engagement score
      if (data.status === 'approved' && reply.status !== 'approved') {
        await updateReviewEngagementScore(reply.review_id);
      }
    }
    
    return NextResponse.json({
      message: updateData.status === 'approved' 
        ? 'Reply updated successfully' 
        : 'Reply updated successfully and pending approval',
      reply_id: replyId
    });
  } catch (error) {
    console.error('Error updating reply:', error);
    return NextResponse.json(
      { error: 'Failed to update reply' },
      { status: 500 }
    );
  }
}

// DELETE /api/replies/[id] - Delete a reply
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  // Check authentication
  const authError = await requireAuth(req);
  if (authError) return authError;
  
  try {
    const replyId = params.id;
    
    if (!replyId || !ObjectId.isValid(replyId)) {
      return NextResponse.json(
        { error: 'Invalid reply ID' },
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
    const { db } = await connectToDatabase('replies');
    const repliesCollection = db.collection('replies');
    
    // Get reply
    const reply = await repliesCollection.findOne({ _id: new ObjectId(replyId) });
    
    if (!reply) {
      return NextResponse.json(
        { error: 'Reply not found' },
        { status: 404 }
      );
    }
    
    // Check if user has permission to delete this reply
    const hasDeletePermission = await hasPermission(user.id, reply.user_id, user.role);
    if (!hasDeletePermission) {
      return NextResponse.json(
        { error: 'Forbidden: You do not have permission to delete this reply' },
        { status: 403 }
      );
    }
    
    // Delete reply
    await repliesCollection.deleteOne({ _id: new ObjectId(replyId) });
    
    // Delete associated reactions
    const reactionsCollection = db.collection('reactions');
    await reactionsCollection.deleteMany({ 
      content_id: replyId,
      content_type: 'reply'
    });
    
    // Update review engagement score if reply was approved
    if (reply.status === 'approved') {
      await updateReviewEngagementScore(reply.review_id);
    }
    
    // Log admin action if admin is deleting
    if (user.role === 'admin' || user.role === 'super_admin') {
      const adminLogsCollection = db.collection('admin_logs');
      await adminLogsCollection.insertOne({
        admin_id: user.id,
        action_type: 'content_delete',
        content_id: replyId,
        content_type: 'reply',
        previous_state: reply,
        createdAt: new Date()
      });
    }
    
    return NextResponse.json({
      message: 'Reply deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting reply:', error);
    return NextResponse.json(
      { error: 'Failed to delete reply' },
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
