import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectToDatabase } from '@/lib/db/database';
import { validateAndFilterContent } from '@/lib/content-filter';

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
    console.error('Error generating static params for review replies:', error);
    return [];
  }
}

// GET handler for fetching replies to a review
export async function GET(
  req: NextRequest,
  { params }: { params: { reviewId: string } }
) {
  try {
    // Get review ID from params
    const { reviewId } = params;
    
    if (!reviewId) {
      return NextResponse.json(
        { error: 'Review ID is required' },
        { status: 400 }
      );
    }
    
    // Connect to database
    const { db, type } = await connectToDatabase();
    
    // Get current user session
    const session = await getServerSession(authOptions);
    const isAdmin = session?.user?.role === 'admin' || session?.user?.role === 'super_admin';
    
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
      
      // Prepare filter
      const filter: Record<string, any> = { review_id: reviewId };
      
      // Only show approved replies to non-admins
      if (!isAdmin) {
        filter.status = 'approved';
      }
      
      // Fetch replies
      const replies = await db.collection('replies')
        .find(filter)
        .sort({ created_at: 1 }) // Oldest first
        .toArray();
      
      // Fetch user data for replies
      const userIds = [...new Set(replies.map((reply: any) => reply.user_id))];
      
      const users = userIds.length > 0
        ? await db.collection('users')
            .find({ _id: { $in: userIds } })
            .project({ _id: 1, name: 1, image: 1, role: 1 })
            .toArray()
        : [];
      
      // Create a map of user data
      const userMap = users.reduce((map: Record<string, { name: string; image?: string; role?: string }>, user: any) => {
        map[user._id] = { name: user.name, image: user.image, role: user.role };
        return map;
      }, {} as Record<string, { name: string; image?: string; role?: string }>);
      
      // Enhance replies with user data
      const enhancedReplies = replies.map((reply: any) => {
        // Add user data
        const user = userMap[reply.user_id];
        
        return {
          ...reply,
          user
        };
      });
      
      return NextResponse.json({ replies: enhancedReplies });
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
      
      // Prepare query
      let query = db.collection('replies').where('review_id', '==', reviewId);
      
      // Only show approved replies to non-admins
      if (!isAdmin) {
        query = query.where('status', '==', 'approved');
      }
      
      // Fetch replies
      const snapshot = await query.orderBy('created_at', 'asc').get();
      
      if (snapshot.empty) {
        return NextResponse.json({ replies: [] });
      }
      
      // Convert to array
      const replies = snapshot.docs.map((doc: any) => ({
        _id: doc.id,
        ...doc.data()
      }));
      
      // Fetch user data for replies
      const userIds = [...new Set(replies.map((reply: any) => reply.user_id))];
      const userPromises = userIds.map(userId => 
        db.collection('users').doc(userId).get()
      );
      
      const userDocs = await Promise.all(userPromises);
      
      // Create a map of user data
      const userMap = userDocs.reduce((map, userDoc) => {
        if (userDoc.exists) {
          const userData = userDoc.data();
          map[userDoc.id] = { 
            name: userData.name || 'Unknown User', 
            image: userData.image,
            role: userData.role
          };
        }
        return map;
      }, {} as Record<string, { name: string; image?: string; role?: string }>);
      
      // Enhance replies with user data
      const enhancedReplies = replies.map((reply: any) => {
        // Add user data
        const user = userMap[reply.user_id];
        
        return {
          ...reply,
          user
        };
      });
      
      return NextResponse.json({ replies: enhancedReplies });
    }
  } catch (error) {
    console.error('Error fetching replies:', error);
    return NextResponse.json(
      { error: 'Failed to fetch replies' },
      { status: 500 }
    );
  }
}

// POST handler for creating a new reply
export async function POST(
  req: NextRequest,
  { params }: { params: { reviewId: string } }
) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized: Please sign in to reply' },
        { status: 401 }
      );
    }
    
    // Get review ID from params
    const { reviewId } = params;
    
    if (!reviewId) {
      return NextResponse.json(
        { error: 'Review ID is required' },
        { status: 400 }
      );
    }
    
    // Parse request body
    const body = await req.json();
    const { content } = body;
    
    // Validate required fields
    if (!content) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      );
    }
    
    // Filter offensive content
    const { filteredText, isValid, errors } = validateAndFilterContent(content, {
      minLength: 3,
      maxLength: 1000,
      filterProfanity: true,
      allowUrls: false
    });
    
    // Check if content is valid
    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid content', details: errors },
        { status: 400 }
      );
    }
    
    // Connect to database
    const { db, type } = await connectToDatabase();
    
    // Check if review exists
    if (type === 'mongodb') {
      // MongoDB implementation
      const review = await db.collection('reviews').findOne({ _id: reviewId });
      
      if (!review) {
        return NextResponse.json(
          { error: 'Review not found' },
          { status: 404 }
        );
      }
      
      // Check if user is a company representative
      const isCompanyRep = session.user.role === 'company' && review.company_id === session.user.company_id;
      
      // Determine reply status (auto-approve for admins and company reps)
      const status = session.user.role === 'admin' || session.user.role === 'super_admin' || isCompanyRep
        ? 'approved'
        : 'pending';
      
      // Prepare reply data
      const replyData = {
        review_id: reviewId,
        user_id: session.user.id,
        content: filteredText,
        is_company_reply: isCompanyRep,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        status
      };
      
      // Create reply
      const result = await db.collection('replies').insertOne(replyData);
      
      // Update reply count on review if approved
      if (status === 'approved') {
        await db.collection('reviews').updateOne(
          { _id: reviewId },
          { $inc: { reply_count: 1 } }
        );
      }
      
      // Create notification for review owner if not self-reply
      if (review.user_id !== session.user.id) {
        await db.collection('notifications').insertOne({
          user_id: review.user_id,
          type: 'review_reply',
          content: {
            review_id: reviewId,
            reply_id: result.insertedId,
            replier_id: session.user.id,
            is_company_reply: isCompanyRep
          },
          is_read: false,
          created_at: new Date().toISOString()
        });
      }
      
      // Create admin notification if reply needs approval
      if (status === 'pending') {
        await db.collection('admin_notifications').insertOne({
          type: 'new_reply',
          content: {
            review_id: reviewId,
            reply_id: result.insertedId,
            user_id: session.user.id
          },
          is_read: false,
          created_at: new Date().toISOString()
        });
      }
      
      // Get user data
      const user = await db.collection('users').findOne(
        { _id: session.user.id },
        { projection: { name: 1, image: 1, role: 1 } }
      );
      
      // Return the created reply with user data
      return NextResponse.json({
        ...replyData,
        _id: result.insertedId,
        user: {
          name: user?.name,
          image: user?.image,
          role: user?.role
        }
      });
    } else {
      // Firestore implementation
      const reviewRef = db.collection('reviews').doc(reviewId);
      const reviewDoc = await reviewRef.get();
      
      if (!reviewDoc.exists) {
        return NextResponse.json(
          { error: 'Review not found' },
          { status: 404 }
        );
      }
      
      const review = reviewDoc.data();
      
      // Check if user is a company representative
      const isCompanyRep = session.user.role === 'company' && review.company_id === session.user.company_id;
      
      // Determine reply status (auto-approve for admins and company reps)
      const status = session.user.role === 'admin' || session.user.role === 'super_admin' || isCompanyRep
        ? 'approved'
        : 'pending';
      
      // Prepare reply data
      const replyData = {
        review_id: reviewId,
        user_id: session.user.id,
        content: filteredText,
        is_company_reply: isCompanyRep,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        status
      };
      
      // Create reply
      const replyRef = await db.collection('replies').add(replyData);
      
      // Update reply count on review if approved
      if (status === 'approved') {
        await reviewRef.update({
          reply_count: (review.reply_count || 0) + 1
        });
      }
      
      // Create notification for review owner if not self-reply
      if (review.user_id !== session.user.id) {
        await db.collection('notifications').add({
          user_id: review.user_id,
          type: 'review_reply',
          content: {
            review_id: reviewId,
            reply_id: replyRef.id,
            replier_id: session.user.id,
            is_company_reply: isCompanyRep
          },
          is_read: false,
          created_at: new Date().toISOString()
        });
      }
      
      // Create admin notification if reply needs approval
      if (status === 'pending') {
        await db.collection('admin_notifications').add({
          type: 'new_reply',
          content: {
            review_id: reviewId,
            reply_id: replyRef.id,
            user_id: session.user.id
          },
          is_read: false,
          created_at: new Date().toISOString()
        });
      }
      
      // Get user data
      const userDoc = await db.collection('users').doc(session.user.id).get();
      const userData = userDoc.data();
      
      // Return the created reply with user data
      return NextResponse.json({
        ...replyData,
        _id: replyRef.id,
        user: {
          name: userData?.name,
          image: userData?.image,
          role: userData?.role
        }
      });
    }
  } catch (error) {
    console.error('Error creating reply:', error);
    return NextResponse.json(
      { error: 'Failed to create reply' },
      { status: 500 }
    );
  }
}
