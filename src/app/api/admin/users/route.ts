import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/database';
import { getCurrentUser, requireAuth } from '@/lib/auth-utils';
import { ObjectId } from 'mongodb';

// GET /api/admin/users - Get users for admin management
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
    const role = url.searchParams.get('role') as 'user' | 'company' | 'admin' | 'super_admin' | undefined;
    const isVerified = url.searchParams.get('is_verified') === 'true' ? true : 
                      url.searchParams.get('is_verified') === 'false' ? false : undefined;
    const search = url.searchParams.get('search');
    const limit = parseInt(url.searchParams.get('limit') || '20');
    const page = parseInt(url.searchParams.get('page') || '1');
    const skip = (page - 1) * limit;
    
    // Build query based on parameters
    const query: any = {};
    
    if (role) query.role = role;
    if (isVerified !== undefined) query.is_verified = isVerified;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Connect to database
    const { db } = await connectToDatabase('users');
    const usersCollection = db.collection('users');
    
    // Get total count for pagination
    const totalCount = await usersCollection.countDocuments(query);
    
    // Get role counts for dashboard
    const roleCounts = {
      user: await usersCollection.countDocuments({ role: 'user' }),
      company: await usersCollection.countDocuments({ role: 'company' }),
      admin: await usersCollection.countDocuments({ role: 'admin' }),
      super_admin: await usersCollection.countDocuments({ role: 'super_admin' })
    };
    
    // Get users with pagination, sorted by creation date (newest first)
    const users = await usersCollection
      .find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();
    
    // Get activity stats for each user
    const usersWithStats = await Promise.all(
      users.map(async (user: any) => {
        // Get review count
        const reviewsCollection = db.collection('reviews');
        const reviewCount = await reviewsCollection.countDocuments({ user_id: user._id.toString() });
        
        // Get reply count
        const repliesCollection = db.collection('replies');
        const replyCount = await repliesCollection.countDocuments({ user_id: user._id.toString() });
        
        // Get reaction count
        const reactionsCollection = db.collection('reactions');
        const reactionCount = await reactionsCollection.countDocuments({ user_id: user._id.toString() });
        
        // Get last activity timestamp
        const lastActivity = await getLastActivityTimestamp(db, user._id.toString());
        
        return {
          ...user,
          stats: {
            reviewCount,
            replyCount,
            reactionCount,
            lastActivity
          }
        };
      })
    );
    
    return NextResponse.json({
      users: usersWithStats,
      roleCounts,
      pagination: {
        total: totalCount,
        page,
        limit,
        pages: Math.ceil(totalCount / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching users for admin:', error);
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

// PUT /api/admin/users - Update user role or verification status
export async function PUT(req: NextRequest) {
  // Check authentication with admin role requirement
  const authError = await requireAuth(req, ['admin', 'super_admin']);
  if (authError) return authError;
  
  try {
    const admin = await getCurrentUser();
    if (!admin) {
      return NextResponse.json(
        { error: 'Unauthorized: User not found' },
        { status: 401 }
      );
    }
    
    const data = await req.json();
    
    // Validate required fields
    if (!data.user_id) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Validate that at least one update field is provided
    if (!data.role && data.is_verified === undefined) {
      return NextResponse.json(
        { error: 'At least one update field (role or is_verified) is required' },
        { status: 400 }
      );
    }
    
    // Validate role if provided
    if (data.role && !['user', 'company', 'admin', 'super_admin'].includes(data.role)) {
      return NextResponse.json(
        { error: 'Invalid role' },
        { status: 400 }
      );
    }
    
    // Connect to database
    const { db } = await connectToDatabase('users');
    const usersCollection = db.collection('users');
    
    // Get user
    const userId = data.user_id;
    if (!ObjectId.isValid(userId)) {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 400 }
      );
    }
    
    const user = await usersCollection.findOne({ _id: new ObjectId(userId) });
    
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }
    
    // Super admin role can only be assigned by another super admin
    if (data.role === 'super_admin' && admin.role !== 'super_admin') {
      return NextResponse.json(
        { error: 'Only super admins can assign super admin role' },
        { status: 403 }
      );
    }
    
    // Prevent super admins from being downgraded by non-super admins
    if (user.role === 'super_admin' && data.role && data.role !== 'super_admin' && admin.role !== 'super_admin') {
      return NextResponse.json(
        { error: 'Only super admins can modify super admin accounts' },
        { status: 403 }
      );
    }
    
    // Build update object
    const updateData: any = { updatedAt: new Date() };
    if (data.role) updateData.role = data.role;
    if (data.is_verified !== undefined) updateData.is_verified = data.is_verified;
    
    // Update user
    await usersCollection.updateOne(
      { _id: new ObjectId(userId) },
      { $set: updateData }
    );
    
    // Log admin action
    const adminLogsCollection = db.collection('admin_logs');
    await adminLogsCollection.insertOne({
      admin_id: admin.id,
      action_type: data.role ? 'user_role_change' : 'user_verification_change',
      content_id: userId,
      content_type: 'user',
      reason: data.reason,
      previous_state: {
        role: user.role,
        is_verified: user.is_verified
      },
      new_state: {
        role: data.role || user.role,
        is_verified: data.is_verified !== undefined ? data.is_verified : user.is_verified
      },
      createdAt: new Date()
    });
    
    // Create notification for user
    const notificationsCollection = db.collection('notifications');
    
    let notificationMessage = '';
    if (data.role && data.role !== user.role) {
      notificationMessage = `تم تغيير دورك في النظام إلى: ${getRoleInArabic(data.role)}`;
    } else if (data.is_verified !== undefined && data.is_verified !== user.is_verified) {
      notificationMessage = data.is_verified 
        ? 'تم التحقق من حسابك بنجاح'
        : 'تم إلغاء التحقق من حسابك';
    }
    
    if (notificationMessage) {
      await notificationsCollection.insertOne({
        user_id: userId,
        type: 'account_update',
        content_id: userId,
        content_type: 'user',
        message: notificationMessage,
        is_read: false,
        createdAt: new Date()
      });
    }
    
    return NextResponse.json({
      message: 'User updated successfully',
      user_id: userId
    });
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    );
  }
}

// Helper function to get the last activity timestamp for a user
async function getLastActivityTimestamp(db: any, userId: string): Promise<Date | null> {
  try {
    // Check reviews
    const reviewsCollection = db.collection('reviews');
    const latestReview = await reviewsCollection
      .find({ user_id: userId })
      .sort({ createdAt: -1 })
      .limit(1)
      .toArray();
    
    // Check replies
    const repliesCollection = db.collection('replies');
    const latestReply = await repliesCollection
      .find({ user_id: userId })
      .sort({ createdAt: -1 })
      .limit(1)
      .toArray();
    
    // Check reactions
    const reactionsCollection = db.collection('reactions');
    const latestReaction = await reactionsCollection
      .find({ user_id: userId })
      .sort({ createdAt: -1 })
      .limit(1)
      .toArray();
    
    // Get the most recent timestamp
    const timestamps = [
      latestReview[0]?.createdAt,
      latestReply[0]?.createdAt,
      latestReaction[0]?.createdAt
    ].filter(Boolean);
    
    if (timestamps.length === 0) {
      return null;
    }
    
    return new Date(Math.max(...timestamps.map(date => date.getTime())));
  } catch (error) {
    console.error('Error getting last activity timestamp:', error);
    return null;
  }
}

// Helper function to get role name in Arabic
function getRoleInArabic(role: string): string {
  switch (role) {
    case 'user':
      return 'مستخدم';
    case 'company':
      return 'شركة';
    case 'admin':
      return 'مدير';
    case 'super_admin':
      return 'مدير النظام';
    default:
      return role;
  }
}
