import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectToDatabase } from '@/lib/db/database';

// Route segment config
export const dynamic = 'force-dynamic';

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
    console.error('Error generating static params for admin reviews:', error);
    return [];
  }
}

// GET handler for fetching a single review by ID
export async function GET(
  req: NextRequest,
  { params }: { params: { reviewId: string } }
) {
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
    
    const { reviewId } = params;
    
    if (!reviewId) {
      return NextResponse.json(
        { error: 'Review ID is required' },
        { status: 400 }
      );
    }
    
    // Connect to database
    const { db, type } = await connectToDatabase();
    
    if (type === 'mongodb') {
      // MongoDB implementation
      const review = await db.collection('reviews').findOne({ _id: reviewId });
      
      if (!review) {
        return NextResponse.json(
          { error: 'Review not found' },
          { status: 404 }
        );
      }
      
      // Fetch user data
      const user = await db.collection('users').findOne(
        { _id: review.user_id },
        { projection: { name: 1, image: 1, email: 1 } }
      );
      
      // Fetch company data
      const company = await db.collection('companies').findOne(
        { _id: review.company_id },
        { projection: { name: 1 } }
      );
      
      // Fetch city data
      const city = await db.collection('cities').findOne(
        { _id: review.city_id },
        { projection: { name: 1 } }
      );
      
      // Fetch replies
      const replies = await db.collection('replies')
        .find({ review_id: reviewId })
        .sort({ created_at: 1 })
        .toArray();
      
      // Fetch user data for replies
      const replyUserIds = [...new Set(replies.map((reply: any) => reply.user_id))];
      
      const replyUsers = replyUserIds.length > 0
        ? await db.collection('users')
            .find({ _id: { $in: replyUserIds } })
            .project({ _id: 1, name: 1, image: 1, role: 1 })
            .toArray()
        : [];
      
      // Create map for quick lookup
      const userMap = replyUsers.reduce((map: Record<string, any>, user: any) => {
        map[user._id] = { name: user.name, image: user.image, role: user.role };
        return map;
      }, {});
      
      // Enhance replies with user data
      const enhancedReplies = replies.map((reply: any) => ({
        ...reply,
        user: userMap[reply.user_id]
      }));
      
      // Fetch reactions
      const reactions = await db.collection('reactions')
        .find({ review_id: reviewId })
        .toArray();
      
      // Count reactions by type
      const reactionCounts = reactions.reduce((counts: Record<string, number>, reaction: any) => {
        counts[reaction.type] = (counts[reaction.type] || 0) + 1;
        return counts;
      }, {});
      
      return NextResponse.json({
        review: {
          ...review,
          user,
          company,
          city
        },
        replies: enhancedReplies,
        reactions: {
          counts: reactionCounts,
          total: reactions.length
        }
      });
    } else {
      // Firestore implementation
      const reviewDoc = await db.collection('reviews').doc(reviewId).get();
      
      if (!reviewDoc.exists) {
        return NextResponse.json(
          { error: 'Review not found' },
          { status: 404 }
        );
      }
      
      const review = {
        _id: reviewDoc.id,
        ...reviewDoc.data()
      };
      
      // Fetch user data
      const userDoc = await db.collection('users').doc(review.user_id).get();
      const user = userDoc.exists ? {
        _id: userDoc.id,
        name: userDoc.data().name,
        image: userDoc.data().image,
        email: userDoc.data().email
      } : null;
      
      // Fetch company data
      const companyDoc = await db.collection('companies').doc(review.company_id).get();
      const company = companyDoc.exists ? {
        _id: companyDoc.id,
        name: companyDoc.data().name
      } : null;
      
      // Fetch city data
      const cityDoc = await db.collection('cities').doc(review.city_id).get();
      const city = cityDoc.exists ? {
        _id: cityDoc.id,
        name: cityDoc.data().name
      } : null;
      
      // Fetch replies
      const repliesSnapshot = await db.collection('replies')
        .where('review_id', '==', reviewId)
        .orderBy('created_at', 'asc')
        .get();
      
      const replies = repliesSnapshot.docs.map((doc: any) => ({
        _id: doc.id,
        ...doc.data()
      }));
      
      // Fetch user data for replies
      const replyUserIds = [...new Set(replies.map((reply: any) => reply.user_id))];
      const userPromises = replyUserIds.map(userId => 
        db.collection('users').doc(userId).get()
      );
      
      const userDocs = await Promise.all(userPromises);
      
      // Create map for quick lookup
      const userMap = userDocs.reduce((map: Record<string, any>, doc: any) => {
        if (doc.exists) {
          const data = doc.data();
          map[doc.id] = { name: data.name, image: data.image, role: data.role };
        }
        return map;
      }, {});
      
      // Enhance replies with user data
      const enhancedReplies = replies.map((reply: any) => ({
        ...reply,
        user: userMap[reply.user_id]
      }));
      
      // Fetch reactions
      const reactionsSnapshot = await db.collection('reactions')
        .where('review_id', '==', reviewId)
        .get();
      
      const reactions = reactionsSnapshot.docs.map((doc: any) => doc.data());
      
      // Count reactions by type
      const reactionCounts = reactions.reduce((counts: Record<string, number>, reaction: any) => {
        counts[reaction.type] = (counts[reaction.type] || 0) + 1;
        return counts;
      }, {});
      
      return NextResponse.json({
        review: {
          ...review,
          user,
          company,
          city
        },
        replies: enhancedReplies,
        reactions: {
          counts: reactionCounts,
          total: reactions.length
        }
      });
    }
  } catch (error) {
    console.error('Error fetching review:', error);
    return NextResponse.json(
      { error: 'Failed to fetch review' },
      { status: 500 }
    );
  }
}

// PUT handler for updating a review's status
export async function PUT(
  req: NextRequest,
  { params }: { params: { reviewId: string } }
) {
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
    
    const { reviewId } = params;
    
    if (!reviewId) {
      return NextResponse.json(
        { error: 'Review ID is required' },
        { status: 400 }
      );
    }
    
    // Parse request body
    const body = await req.json();
    const { status, reason } = body;
    
    // Validate status
    if (!status || !['approve', 'reject'].includes(status)) {
      return NextResponse.json(
        { error: 'Invalid status. Must be "approve" or "reject"' },
        { status: 400 }
      );
    }
    
    // Validate reason for rejection
    if (status === 'reject' && !reason) {
      return NextResponse.json(
        { error: 'Reason is required for rejection' },
        { status: 400 }
      );
    }
    
    // Connect to database
    const { db, type } = await connectToDatabase();
    
    // Prepare update data
    const updateData = {
      status: status === 'approve' ? 'approved' : 'rejected',
      updated_at: new Date().toISOString(),
      ...(status === 'reject' && { rejection_reason: reason }),
      admin_id: session.user.id
    };
    
    if (type === 'mongodb') {
      // MongoDB implementation
      // Check if review exists
      const review = await db.collection('reviews').findOne({ _id: reviewId });
      
      if (!review) {
        return NextResponse.json(
          { error: 'Review not found' },
          { status: 404 }
        );
      }
      
      // Update review
      await db.collection('reviews').updateOne(
        { _id: reviewId },
        { $set: updateData }
      );
      
      // Create admin log
      await db.collection('admin_logs').insertOne({
        admin_id: session.user.id,
        action_type: status === 'approve' ? 'review_approved' : 'review_rejected',
        content_id: reviewId,
        details: status === 'reject' ? { reason } : {},
        created_at: new Date().toISOString()
      });
      
      // Create notification for review owner
      await db.collection('notifications').insertOne({
        user_id: review.user_id,
        type: status === 'approve' ? 'review_approved' : 'review_rejected',
        content: {
          review_id: reviewId,
          ...(status === 'reject' && { reason })
        },
        is_read: false,
        created_at: new Date().toISOString()
      });
      
      return NextResponse.json({
        success: true,
        message: status === 'approve' ? 'Review approved successfully' : 'Review rejected successfully'
      });
    } else {
      // Firestore implementation
      // Check if review exists
      const reviewRef = db.collection('reviews').doc(reviewId);
      const reviewDoc = await reviewRef.get();
      
      if (!reviewDoc.exists) {
        return NextResponse.json(
          { error: 'Review not found' },
          { status: 404 }
        );
      }
      
      const review = reviewDoc.data();
      
      // Update review
      await reviewRef.update(updateData);
      
      // Create admin log
      await db.collection('admin_logs').add({
        admin_id: session.user.id,
        action_type: status === 'approve' ? 'review_approved' : 'review_rejected',
        content_id: reviewId,
        details: status === 'reject' ? { reason } : {},
        created_at: new Date().toISOString()
      });
      
      // Create notification for review owner
      await db.collection('notifications').add({
        user_id: review?.user_id,
        type: status === 'approve' ? 'review_approved' : 'review_rejected',
        content: {
          review_id: reviewId,
          ...(status === 'reject' && { reason })
        },
        is_read: false,
        created_at: new Date().toISOString()
      });
      
      return NextResponse.json({
        success: true,
        message: status === 'approve' ? 'Review approved successfully' : 'Review rejected successfully'
      });
    }
  } catch (error) {
    console.error('Error updating review:', error);
    return NextResponse.json(
      { error: 'Failed to update review' },
      { status: 500 }
    );
  }
}

// DELETE handler for deleting a review
export async function DELETE(
  req: NextRequest,
  { params }: { params: { reviewId: string } }
) {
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
    
    const { reviewId } = params;
    
    if (!reviewId) {
      return NextResponse.json(
        { error: 'Review ID is required' },
        { status: 400 }
      );
    }
    
    // Connect to database
    const { db, type } = await connectToDatabase();
    
    if (type === 'mongodb') {
      // MongoDB implementation
      // Check if review exists
      const review = await db.collection('reviews').findOne({ _id: reviewId });
      
      if (!review) {
        return NextResponse.json(
          { error: 'Review not found' },
          { status: 404 }
        );
      }
      
      // Delete related data
      // 1. Delete replies
      await db.collection('replies').deleteMany({ review_id: reviewId });
      
      // 2. Delete reactions
      await db.collection('reactions').deleteMany({ review_id: reviewId });
      
      // 3. Delete review images (in a real app, you'd also delete the files from storage)
      await db.collection('review_images').deleteMany({ review_id: reviewId });
      
      // 4. Delete the review
      await db.collection('reviews').deleteOne({ _id: reviewId });
      
      // Create admin log
      await db.collection('admin_logs').insertOne({
        admin_id: session.user.id,
        action_type: 'review_deleted',
        content_id: reviewId,
        details: { user_id: review.user_id },
        created_at: new Date().toISOString()
      });
      
      return NextResponse.json({
        success: true,
        message: 'Review and related data deleted successfully'
      });
    } else {
      // Firestore implementation
      // Check if review exists
      const reviewRef = db.collection('reviews').doc(reviewId);
      const reviewDoc = await reviewRef.get();
      
      if (!reviewDoc.exists) {
        return NextResponse.json(
          { error: 'Review not found' },
          { status: 404 }
        );
      }
      
      const review = reviewDoc.data();
      
      // Delete related data using batch operations
      const batch = db.batch();
      
      // 1. Delete replies
      const repliesSnapshot = await db.collection('replies')
        .where('review_id', '==', reviewId)
        .get();
      
      repliesSnapshot.docs.forEach((doc: any) => {
        batch.delete(doc.ref);
      });
      
      // 2. Delete reactions
      const reactionsSnapshot = await db.collection('reactions')
        .where('review_id', '==', reviewId)
        .get();
      
      reactionsSnapshot.docs.forEach((doc: any) => {
        batch.delete(doc.ref);
      });
      
      // 3. Delete review images (in a real app, you'd also delete the files from storage)
      const imagesSnapshot = await db.collection('review_images')
        .where('review_id', '==', reviewId)
        .get();
      
      imagesSnapshot.docs.forEach((doc: any) => {
        batch.delete(doc.ref);
      });
      
      // 4. Delete the review
      batch.delete(reviewRef);
      
      // Commit the batch
      await batch.commit();
      
      // Create admin log
      await db.collection('admin_logs').add({
        admin_id: session.user.id,
        action_type: 'review_deleted',
        content_id: reviewId,
        details: { user_id: review?.user_id },
        created_at: new Date().toISOString()
      });
      
      return NextResponse.json({
        success: true,
        message: 'Review and related data deleted successfully'
      });
    }
  } catch (error) {
    console.error('Error deleting review:', error);
    return NextResponse.json(
      { error: 'Failed to delete review' },
      { status: 500 }
    );
  }
}
