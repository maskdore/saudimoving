import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectToDatabase } from '@/lib/db/database';

// Route segment config
export const dynamic = 'force-dynamic';

// GET handler for fetching user notifications
export async function GET(req: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized: Please sign in to view notifications' },
        { status: 401 }
      );
    }
    
    // Get query parameters
    const url = new URL(req.url);
    const limit = parseInt(url.searchParams.get('limit') || '20', 10);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const unreadOnly = url.searchParams.get('unread') === 'true';
    
    // Connect to database
    const { db, type } = await connectToDatabase();
    
    if (type === 'mongodb') {
      // MongoDB implementation
      const skip = (page - 1) * limit;
      
      // Prepare filter
      const filter: Record<string, any> = { user_id: session.user.id };
      
      if (unreadOnly) {
        filter.is_read = false;
      }
      
      // Fetch notifications
      const notifications = await db.collection('notifications')
        .find(filter)
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(limit)
        .toArray();
      
      // Count total notifications for pagination
      const totalNotifications = await db.collection('notifications').countDocuments(filter);
      
      // Count unread notifications
      const unreadCount = await db.collection('notifications').countDocuments({
        user_id: session.user.id,
        is_read: false
      });
      
      return NextResponse.json({
        notifications,
        unreadCount,
        pagination: {
          total: totalNotifications,
          page,
          limit,
          pages: Math.ceil(totalNotifications / limit)
        }
      });
    } else {
      // Firestore implementation
      let query = db.collection('notifications')
        .where('user_id', '==', session.user.id);
      
      if (unreadOnly) {
        query = query.where('is_read', '==', false);
      }
      
      // Fetch notifications
      const snapshot = await query
        .orderBy('created_at', 'desc')
        .limit(limit)
        .offset((page - 1) * limit)
        .get();
      
      if (snapshot.empty) {
        return NextResponse.json({
          notifications: [],
          unreadCount: 0,
          pagination: {
            total: 0,
            page,
            limit,
            pages: 0
          }
        });
      }
      
      // Convert to array
      const notifications = snapshot.docs.map((doc: any) => ({
        _id: doc.id,
        ...doc.data()
      }));
      
      // Count total notifications for pagination
      const totalSnapshot = await db.collection('notifications')
        .where('user_id', '==', session.user.id)
        .count()
        .get();
      
      const totalNotifications = totalSnapshot.data().count;
      
      // Count unread notifications
      const unreadSnapshot = await db.collection('notifications')
        .where('user_id', '==', session.user.id)
        .where('is_read', '==', false)
        .count()
        .get();
      
      const unreadCount = unreadSnapshot.data().count;
      
      return NextResponse.json({
        notifications,
        unreadCount,
        pagination: {
          total: totalNotifications,
          page,
          limit,
          pages: Math.ceil(totalNotifications / limit)
        }
      });
    }
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return NextResponse.json(
      { error: 'Failed to fetch notifications' },
      { status: 500 }
    );
  }
}

// PUT handler for marking notifications as read
export async function PUT(req: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized: Please sign in to update notifications' },
        { status: 401 }
      );
    }
    
    // Parse request body
    const body = await req.json();
    const { notification_ids, all } = body;
    
    // Validate parameters
    if (!notification_ids && !all) {
      return NextResponse.json(
        { error: 'Either notification_ids or all parameter is required' },
        { status: 400 }
      );
    }
    
    // Connect to database
    const { db, type } = await connectToDatabase();
    
    if (type === 'mongodb') {
      // MongoDB implementation
      if (all) {
        // Mark all notifications as read
        await db.collection('notifications').updateMany(
          { user_id: session.user.id, is_read: false },
          { $set: { is_read: true, updated_at: new Date().toISOString() } }
        );
        
        return NextResponse.json({ success: true, message: 'All notifications marked as read' });
      } else {
        // Mark specific notifications as read
        await db.collection('notifications').updateMany(
          { 
            _id: { $in: notification_ids },
            user_id: session.user.id // Ensure user can only update their own notifications
          },
          { $set: { is_read: true, updated_at: new Date().toISOString() } }
        );
        
        return NextResponse.json({ success: true, message: 'Notifications marked as read' });
      }
    } else {
      // Firestore implementation
      if (all) {
        // Mark all notifications as read
        const snapshot = await db.collection('notifications')
          .where('user_id', '==', session.user.id)
          .where('is_read', '==', false)
          .get();
        
        const batch = db.batch();
        
        snapshot.docs.forEach((doc: any) => {
          batch.update(doc.ref, { 
            is_read: true, 
            updated_at: new Date().toISOString() 
          });
        });
        
        await batch.commit();
        
        return NextResponse.json({ success: true, message: 'All notifications marked as read' });
      } else {
        // Mark specific notifications as read
        const batch = db.batch();
        
        // Verify ownership and update each notification
        for (const id of notification_ids) {
          const notificationRef = db.collection('notifications').doc(id);
          const notificationDoc = await notificationRef.get();
          
          if (notificationDoc.exists && notificationDoc.data().user_id === session.user.id) {
            batch.update(notificationRef, { 
              is_read: true, 
              updated_at: new Date().toISOString() 
            });
          }
        }
        
        await batch.commit();
        
        return NextResponse.json({ success: true, message: 'Notifications marked as read' });
      }
    }
  } catch (error) {
    console.error('Error updating notifications:', error);
    return NextResponse.json(
      { error: 'Failed to update notifications' },
      { status: 500 }
    );
  }
}
