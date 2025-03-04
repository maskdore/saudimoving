import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectToDatabase } from '@/lib/db/database';

// Route segment config
export const dynamic = 'force-dynamic';

// GET handler for fetching admin dashboard statistics
export async function GET(req: NextRequest) {
  try {
    // Check authentication and authorization
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized: Please sign in' },
        { status: 401 }
      );
    }
    
    if (!session.user?.role || !['admin', 'super_admin'].includes(session.user.role as string)) {
      return NextResponse.json(
        { error: 'Forbidden: Insufficient permissions' },
        { status: 403 }
      );
    }
    
    // Connect to database
    const { db, type } = await connectToDatabase();
    
    if (type === 'mongodb') {
      // MongoDB implementation
      
      // Safely execute countDocuments with error handling
      async function safeCount(collection, query = {}) {
        try {
          return await db.collection(collection).countDocuments(query);
        } catch (error) {
          console.error(`Error counting ${collection}:`, error);
          return 0;
        }
      }
      
      // User stats
      const totalUsers = await safeCount('users');
      const verifiedUsers = await safeCount('users', { emailVerified: { $ne: null } });
      const companyUsers = await safeCount('users', { role: 'company' });
      
      // Review stats
      const totalReviews = await safeCount('reviews');
      const pendingReviews = await safeCount('reviews', { status: 'pending' });
      const approvedReviews = await safeCount('reviews', { status: 'approved' });
      const rejectedReviews = await safeCount('reviews', { status: 'rejected' });
      
      // Calculate average rating
      const ratingAggregation = await db.collection('reviews')
        .aggregate([
          { $match: { status: 'approved' } },
          { $group: { _id: null, avgRating: { $avg: '$rating' } } }
        ])
        .toArray();
      
      const avgRating = ratingAggregation.length > 0 ? ratingAggregation[0].avgRating : 0;
      
      // Reply stats
      const totalReplies = await safeCount('replies');
      const pendingReplies = await safeCount('replies', { status: 'pending' });
      const companyReplies = await safeCount('replies', { is_company_reply: true });
      
      // Reaction stats
      const totalReactions = await safeCount('reactions');
      const likeReactions = await safeCount('reactions', { type: 'like' });
      const dislikeReactions = await safeCount('reactions', { type: 'dislike' });
      
      return NextResponse.json({
        users: {
          total: totalUsers,
          verified: verifiedUsers,
          companies: companyUsers
        },
        reviews: {
          total: totalReviews,
          pending: pendingReviews,
          approved: approvedReviews,
          rejected: rejectedReviews,
          avgRating
        },
        replies: {
          total: totalReplies,
          pending: pendingReplies,
          companyReplies
        },
        reactions: {
          total: totalReactions,
          likes: likeReactions,
          dislikes: dislikeReactions
        }
      });
    } else {
      // Firestore implementation
      
      // Users statistics
      const usersSnapshot = await db.collection('users').get();
      const users = usersSnapshot.docs.map((doc: any) => doc.data());
      
      const totalUsers = users.length;
      const verifiedUsers = users.filter((user: any) => user.emailVerified).length;
      const companyUsers = users.filter((user: any) => user.role === 'company').length;
      
      // Reviews statistics
      const reviewsSnapshot = await db.collection('reviews').get();
      const reviews = reviewsSnapshot.docs.map((doc: any) => doc.data());
      
      const totalReviews = reviews.length;
      const pendingReviews = reviews.filter((review: any) => review.status === 'pending').length;
      const approvedReviews = reviews.filter((review: any) => review.status === 'approved').length;
      const rejectedReviews = reviews.filter((review: any) => review.status === 'rejected').length;
      
      // Calculate average rating
      const approvedReviewsArray = reviews.filter((review: any) => review.status === 'approved');
      const totalRating = approvedReviewsArray.reduce((sum: number, review: any) => sum + review.rating, 0);
      const avgRating = approvedReviewsArray.length > 0 ? totalRating / approvedReviewsArray.length : 0;
      
      // Replies statistics
      const repliesSnapshot = await db.collection('replies').get();
      const replies = repliesSnapshot.docs.map((doc: any) => doc.data());
      
      const totalReplies = replies.length;
      const pendingReplies = replies.filter((reply: any) => reply.status === 'pending').length;
      const companyReplies = replies.filter((reply: any) => reply.is_company_reply === true).length;
      
      // Reactions statistics
      const reactionsSnapshot = await db.collection('reactions').get();
      const reactions = reactionsSnapshot.docs.map((doc: any) => doc.data());
      
      const totalReactions = reactions.length;
      const likeReactions = reactions.filter((reaction: any) => reaction.type === 'like').length;
      const dislikeReactions = reactions.filter((reaction: any) => reaction.type === 'dislike').length;
      
      return NextResponse.json({
        users: {
          total: totalUsers,
          verified: verifiedUsers,
          companies: companyUsers
        },
        reviews: {
          total: totalReviews,
          pending: pendingReviews,
          approved: approvedReviews,
          rejected: rejectedReviews,
          avgRating
        },
        replies: {
          total: totalReplies,
          pending: pendingReplies,
          companyReplies
        },
        reactions: {
          total: totalReactions,
          likes: likeReactions,
          dislikes: dislikeReactions
        }
      });
    }
  } catch (error) {
    console.error('Error fetching admin statistics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch admin statistics' },
      { status: 500 }
    );
  }
}
