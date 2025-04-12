import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectToDatabase } from '@/lib/db/database';

// Route segment config
export const dynamic = 'force-dynamic';

// POST handler for adding or removing reactions
export async function POST(req: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized: Please sign in to react to reviews' },
        { status: 401 }
      );
    }
    
    // Parse request body
    const body = await req.json();
    const { review_id, type, action } = body;
    
    // Validate required fields
    if (!review_id) {
      return NextResponse.json(
        { error: 'Review ID is required' },
        { status: 400 }
      );
    }
    
    if (!type || !['like', 'dislike'].includes(type)) {
      return NextResponse.json(
        { error: 'Valid reaction type (like or dislike) is required' },
        { status: 400 }
      );
    }
    
    if (!action || !['add', 'remove'].includes(action)) {
      return NextResponse.json(
        { error: 'Valid action (add or remove) is required' },
        { status: 400 }
      );
    }
    
    // Connect to database
    const { db, type: dbType } = await connectToDatabase();
    
    if (dbType === 'mongodb') {
      // MongoDB implementation
      
      // Check if review exists
      const review = await db.collection('reviews').findOne({ _id: review_id });
      
      if (!review) {
        return NextResponse.json(
          { error: 'Review not found' },
          { status: 404 }
        );
      }
      
      // Check if user has already reacted
      const existingReaction = await db.collection('reactions').findOne({
        review_id,
        user_id: session.user.id
      });
      
      if (action === 'add') {
        if (existingReaction) {
          // Update existing reaction if different
          if (existingReaction.type !== type) {
            await db.collection('reactions').updateOne(
              { _id: existingReaction._id },
              { $set: { type, updated_at: new Date().toISOString() } }
            );
            
            // Return updated reaction
            return NextResponse.json({
              reaction: {
                review_id,
                user_id: session.user.id,
                type,
                updated_at: new Date().toISOString()
              }
            });
          } else {
            // Reaction already exists with same type
            return NextResponse.json({
              reaction: existingReaction
            });
          }
        } else {
          // Create new reaction
          const reactionData = {
            review_id,
            user_id: session.user.id,
            type,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          };
          
          const result = await db.collection('reactions').insertOne(reactionData);
          
          // Update reaction count on review
          await db.collection('reviews').updateOne(
            { _id: review_id },
            { $inc: { reaction_count: 1 } }
          );
          
          // Create notification for review owner if not self-reaction
          if (review.user_id !== session.user.id) {
            await db.collection('notifications').insertOne({
              user_id: review.user_id,
              type: 'review_reaction',
              content: {
                review_id,
                reaction_id: result.insertedId,
                reactor_id: session.user.id,
                reaction_type: type
              },
              is_read: false,
              created_at: new Date().toISOString()
            });
          }
          
          // Return created reaction
          return NextResponse.json({
            reaction: {
              ...reactionData,
              _id: result.insertedId
            }
          });
        }
      } else if (action === 'remove') {
        if (existingReaction) {
          // Remove reaction
          await db.collection('reactions').deleteOne({ _id: existingReaction._id });
          
          // Update reaction count on review
          await db.collection('reviews').updateOne(
            { _id: review_id },
            { $inc: { reaction_count: -1 } }
          );
          
          // Return success
          return NextResponse.json({
            success: true,
            message: 'Reaction removed successfully'
          });
        } else {
          // No reaction to remove
          return NextResponse.json({
            success: false,
            message: 'No reaction found to remove'
          });
        }
      }
    } else {
      // Firestore implementation
      
      // Check if review exists
      const reviewRef = db.collection('reviews').doc(review_id);
      const reviewDoc = await reviewRef.get();
      
      if (!reviewDoc.exists) {
        return NextResponse.json(
          { error: 'Review not found' },
          { status: 404 }
        );
      }
      
      const review = reviewDoc.data();
      
      // Check if user has already reacted
      const reactionsSnapshot = await db.collection('reactions')
        .where('review_id', '==', review_id)
        .where('user_id', '==', session.user.id)
        .get();
      
      const existingReaction = !reactionsSnapshot.empty ? {
        _id: reactionsSnapshot.docs[0].id,
        ...reactionsSnapshot.docs[0].data()
      } : null;
      
      if (action === 'add') {
        if (existingReaction) {
          // Update existing reaction if different
          if (existingReaction.type !== type) {
            await db.collection('reactions').doc(existingReaction._id).update({
              type,
              updated_at: new Date().toISOString()
            });
            
            // Return updated reaction
            return NextResponse.json({
              reaction: {
                review_id,
                user_id: session.user.id,
                type,
                updated_at: new Date().toISOString()
              }
            });
          } else {
            // Reaction already exists with same type
            return NextResponse.json({
              reaction: existingReaction
            });
          }
        } else {
          // Create new reaction
          const reactionData = {
            review_id,
            user_id: session.user.id,
            type,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          };
          
          const reactionRef = await db.collection('reactions').add(reactionData);
          
          // Update reaction count on review
          await reviewRef.update({
            reaction_count: (review.reaction_count || 0) + 1
          });
          
          // Create notification for review owner if not self-reaction
          if (review.user_id !== session.user.id) {
            await db.collection('notifications').add({
              user_id: review.user_id,
              type: 'review_reaction',
              content: {
                review_id,
                reaction_id: reactionRef.id,
                reactor_id: session.user.id,
                reaction_type: type
              },
              is_read: false,
              created_at: new Date().toISOString()
            });
          }
          
          // Return created reaction
          return NextResponse.json({
            reaction: {
              ...reactionData,
              _id: reactionRef.id
            }
          });
        }
      } else if (action === 'remove') {
        if (existingReaction) {
          // Remove reaction
          await db.collection('reactions').doc(existingReaction._id).delete();
          
          // Update reaction count on review
          await reviewRef.update({
            reaction_count: Math.max((review.reaction_count || 0) - 1, 0)
          });
          
          // Return success
          return NextResponse.json({
            success: true,
            message: 'Reaction removed successfully'
          });
        } else {
          // No reaction to remove
          return NextResponse.json({
            success: false,
            message: 'No reaction found to remove'
          });
        }
      }
    }
    
    // Should never reach here
    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Error handling reaction:', error);
    return NextResponse.json(
      { error: 'Failed to process reaction' },
      { status: 500 }
    );
  }
}
