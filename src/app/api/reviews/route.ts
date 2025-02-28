import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectToDatabase } from '@/lib/db/database';
import { validateAndFilterContent } from '../../../lib/content-filter';

// Route segment config
export const dynamic = 'force-dynamic';

// GET handler for fetching reviews
export async function GET(req: NextRequest) {
  try {
    // Get query parameters
    const url = new URL(req.url);
    const companyId = url.searchParams.get('company_id');
    const cityId = url.searchParams.get('city_id');
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const limit = parseInt(url.searchParams.get('limit') || '5', 10);
    const sort = url.searchParams.get('sort') || 'recent';
    
    // Validate parameters
    if (!companyId && !cityId) {
      return NextResponse.json(
        { error: 'Either company_id or city_id is required' },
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
      const skip = (page - 1) * limit;
      
      // Prepare filter
      const filter: Record<string, any> = {};
      
      if (companyId) {
        filter.company_id = companyId;
      }
      
      if (cityId) {
        filter.city_id = cityId;
      }
      
      // Only show approved reviews to non-admins
      if (!isAdmin) {
        filter.status = 'approved';
      }
      
      // Prepare sort options
      let sortOptions: Record<string, any> = {};
      
      switch (sort) {
        case 'rating':
          sortOptions = { rating: -1, created_at: -1 };
          break;
        case 'engagement':
          sortOptions = { reaction_count: -1, reply_count: -1, created_at: -1 };
          break;
        case 'recent':
        default:
          sortOptions = { created_at: -1 };
          break;
      }
      
      // Fetch reviews
      const reviews = await db.collection('reviews')
        .find(filter)
        .sort(sortOptions)
        .skip(skip)
        .limit(limit)
        .toArray();
      
      // Count total reviews for pagination
      const totalReviews = await db.collection('reviews').countDocuments(filter);
      
      // Fetch user data for reviews
      const userIds = [...new Set(reviews.map((review: any) => review.user_id))];
      
      const users = userIds.length > 0
        ? await db.collection('users')
            .find({ _id: { $in: userIds } })
            .project({ _id: 1, name: 1, image: 1, role: 1 })
            .toArray()
        : [];
      
      // Create a map of user data
      const userMap = users.reduce((map: Record<string, any>, user: any) => {
        map[user._id] = { name: user.name, image: user.image, role: user.role };
        return map;
      }, {});
      
      // Fetch reactions for reviews if user is logged in
      let userReactions: Record<string, string> = {};
      
      if (session?.user?.id) {
        const reactions = await db.collection('reactions')
          .find({ 
            review_id: { $in: reviews.map((review: any) => review._id) },
            user_id: session.user.id
          })
          .toArray();
        
        userReactions = reactions.reduce((map: Record<string, string>, reaction: any) => {
          map[reaction.review_id] = reaction.type;
          return map;
        }, {});
      }
      
      // Count reactions for each review
      const reactionCounts = await db.collection('reactions')
        .aggregate([
          { $match: { review_id: { $in: reviews.map((review: any) => review._id) } } },
          { $group: { 
              _id: { review_id: '$review_id', type: '$type' },
              count: { $sum: 1 }
            }
          }
        ])
        .toArray();
      
      // Create a map of reaction counts
      const reactionMap = reactionCounts.reduce((map: Record<string, Record<string, number>>, item: any) => {
        const reviewId = item._id.review_id;
        const type = item._id.type;
        
        if (!map[reviewId]) {
          map[reviewId] = { like: 0, dislike: 0 };
        }
        
        map[reviewId][type] = item.count;
        return map;
      }, {});
      
      // Enhance reviews with user data and reactions
      const enhancedReviews = reviews.map((review: any) => {
        // Add user data
        const user = userMap[review.user_id];
        
        // Add reactions
        const reactions = reactionMap[review._id] || { like: 0, dislike: 0 };
        const userReaction = userReactions[review._id] || null;
        
        return {
          ...review,
          user,
          reactions: {
            ...reactions,
            userReaction
          }
        };
      });
      
      return NextResponse.json({
        reviews: enhancedReviews,
        pagination: {
          total: totalReviews,
          page,
          limit,
          pages: Math.ceil(totalReviews / limit)
        }
      });
    } else {
      // Firestore implementation
      // Prepare filter
      let query = db.collection('reviews');
      
      if (companyId) {
        query = query.where('company_id', '==', companyId);
      }
      
      if (cityId) {
        query = query.where('city_id', '==', cityId);
      }
      
      // Only show approved reviews to non-admins
      if (!isAdmin) {
        query = query.where('status', '==', 'approved');
      }
      
      // Prepare sort options
      let sortField = 'created_at';
      
      switch (sort) {
        case 'rating':
          sortField = 'rating';
          break;
        case 'engagement':
          sortField = 'reaction_count';
          break;
        case 'recent':
        default:
          sortField = 'created_at';
          break;
      }
      
      // Fetch reviews
      const snapshot = await query
        .orderBy(sortField, 'desc')
        .limit(limit)
        .offset((page - 1) * limit)
        .get();
      
      if (snapshot.empty) {
        return NextResponse.json({
          reviews: [],
          pagination: {
            total: 0,
            page,
            limit,
            pages: 0
          }
        });
      }
      
      // Convert to array
      const reviews = snapshot.docs.map((doc: any) => ({
        _id: doc.id,
        ...doc.data()
      }));
      
      // Fetch user data for reviews
      const userIds = [...new Set(reviews.map((review: any) => review.user_id))];
      const userPromises = userIds.map(userId => 
        db.collection('users').doc(userId).get()
      );
      
      const userDocs = await Promise.all(userPromises);
      
      // Create a map of user data
      const userMap = userDocs.reduce((map: Record<string, any>, doc: any) => {
        if (doc.exists) {
          const data = doc.data();
          map[doc.id] = { name: data.name, image: data.image, role: data.role };
        }
        return map;
      }, {});
      
      // Fetch reactions for reviews if user is logged in
      let userReactions: Record<string, string> = {};
      
      if (session?.user?.id) {
        const reactionsPromises = reviews.map((review: any) => 
          db.collection('reactions')
            .where('review_id', '==', review._id)
            .where('user_id', '==', session.user.id)
            .get()
        );
        
        const reactionsSnapshots = await Promise.all(reactionsPromises);
        
        reactionsSnapshots.forEach((snapshot, index) => {
          if (!snapshot.empty) {
            userReactions[reviews[index]._id] = snapshot.docs[0].data().type;
          }
        });
      }
      
      // Count reactions for each review
      const reactionPromises = reviews.map((review: any) => 
        Promise.all([
          db.collection('reactions')
            .where('review_id', '==', review._id)
            .where('type', '==', 'like')
            .count()
            .get(),
          db.collection('reactions')
            .where('review_id', '==', review._id)
            .where('type', '==', 'dislike')
            .count()
            .get()
        ])
      );
      
      const reactionCounts = await Promise.all(reactionPromises);
      
      // Create a map of reaction counts
      const reactionMap = reactionCounts.reduce((map: Record<string, Record<string, number>>, counts, index) => {
        const reviewId = reviews[index]._id;
        map[reviewId] = { 
          like: counts[0].data().count,
          dislike: counts[1].data().count
        };
        return map;
      }, {});
      
      // Enhance reviews with user data and reactions
      const enhancedReviews = reviews.map((review: any) => {
        // Add user data
        const user = userMap[review.user_id];
        
        // Add reactions
        const reactions = reactionMap[review._id] || { like: 0, dislike: 0 };
        const userReaction = userReactions[review._id] || null;
        
        return {
          ...review,
          user,
          reactions: {
            ...reactions,
            userReaction
          }
        };
      });
      
      // Count total reviews for pagination
      const countQuery = db.collection('reviews');
      
      if (companyId) {
        countQuery.where('company_id', '==', companyId);
      }
      
      if (cityId) {
        countQuery.where('city_id', '==', cityId);
      }
      
      if (!isAdmin) {
        countQuery.where('status', '==', 'approved');
      }
      
      const countSnapshot = await countQuery.count().get();
      const totalReviews = countSnapshot.data().count;
      
      return NextResponse.json({
        reviews: enhancedReviews,
        pagination: {
          total: totalReviews,
          page,
          limit,
          pages: Math.ceil(totalReviews / limit)
        }
      });
    }
  } catch (error) {
    console.error('Error fetching reviews:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}

// POST handler for creating a new review
export async function POST(req: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized: Please sign in to submit a review' },
        { status: 401 }
      );
    }
    
    // Parse request body
    const body = await req.json();
    const { company_id, city_id, rating, content, images } = body;
    
    // Validate required fields
    if (!company_id && !city_id) {
      return NextResponse.json(
        { error: 'Either company_id or city_id is required' },
        { status: 400 }
      );
    }
    
    if (!rating) {
      return NextResponse.json(
        { error: 'Rating is required' },
        { status: 400 }
      );
    }
    
    if (!content) {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      );
    }
    
    // Validate rating
    const ratingNumber = Number(rating);
    if (isNaN(ratingNumber) || ratingNumber < 1 || ratingNumber > 5) {
      return NextResponse.json(
        { error: 'Rating must be a number between 1 and 5' },
        { status: 400 }
      );
    }
    
    // Validate and filter content
    const { isValid, filteredText, errors } = validateAndFilterContent(content, {
      minLength: 10,
      maxLength: 1000,
      filterProfanity: true,
      allowUrls: false
    });
    
    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid content', details: errors },
        { status: 400 }
      );
    }
    
    // Connect to database
    const { db, type } = await connectToDatabase();
    
    // Check if user has already reviewed this company or city
    if (type === 'mongodb') {
      // MongoDB implementation
      const filter: Record<string, any> = { user_id: session.user.id };
      
      if (company_id) {
        filter.company_id = company_id;
      }
      
      if (city_id) {
        filter.city_id = city_id;
      }
      
      const existingReview = await db.collection('reviews').findOne(filter);
      
      if (existingReview) {
        return NextResponse.json(
          { error: 'You have already submitted a review for this company or city' },
          { status: 400 }
        );
      }
      
      // Determine review status (auto-approve for admins)
      const status = session.user.role === 'admin' || session.user.role === 'super_admin'
        ? 'approved'
        : 'pending';
      
      // Prepare review data
      const reviewData = {
        user_id: session.user.id,
        company_id: company_id || null,
        city_id: city_id || null,
        rating: ratingNumber,
        content: filteredText,
        images: images || [],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        status,
        reply_count: 0,
        reaction_count: 0
      };
      
      // Create review
      const result = await db.collection('reviews').insertOne(reviewData);
      
      // Create admin notification if review needs approval
      if (status === 'pending') {
        await db.collection('admin_notifications').insertOne({
          type: 'new_review',
          content: {
            review_id: result.insertedId,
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
      
      // Return the created review with user data
      return NextResponse.json({
        review: {
          ...reviewData,
          _id: result.insertedId,
          user: {
            name: user?.name,
            image: user?.image,
            role: user?.role
          },
          reactions: {
            like: 0,
            dislike: 0,
            userReaction: null
          }
        }
      });
    } else {
      // Firestore implementation
      // Check if user has already reviewed this company or city
      let query = db.collection('reviews').where('user_id', '==', session.user.id);
      
      if (company_id) {
        query = query.where('company_id', '==', company_id);
      }
      
      if (city_id) {
        query = query.where('city_id', '==', city_id);
      }
      
      const existingReviewSnapshot = await query.get();
      
      if (!existingReviewSnapshot.empty) {
        return NextResponse.json(
          { error: 'You have already submitted a review for this company or city' },
          { status: 400 }
        );
      }
      
      // Determine review status (auto-approve for admins)
      const status = session.user.role === 'admin' || session.user.role === 'super_admin'
        ? 'approved'
        : 'pending';
      
      // Prepare review data
      const reviewData = {
        user_id: session.user.id,
        company_id: company_id || null,
        city_id: city_id || null,
        rating: ratingNumber,
        content: filteredText,
        images: images || [],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        status,
        reply_count: 0,
        reaction_count: 0
      };
      
      // Create review
      const reviewRef = await db.collection('reviews').add(reviewData);
      
      // Create admin notification if review needs approval
      if (status === 'pending') {
        await db.collection('admin_notifications').add({
          type: 'new_review',
          content: {
            review_id: reviewRef.id,
            user_id: session.user.id
          },
          is_read: false,
          created_at: new Date().toISOString()
        });
      }
      
      // Get user data
      const userDoc = await db.collection('users').doc(session.user.id).get();
      const userData = userDoc.data();
      
      // Return the created review with user data
      return NextResponse.json({
        review: {
          ...reviewData,
          _id: reviewRef.id,
          user: {
            name: userData?.name,
            image: userData?.image,
            role: userData?.role
          },
          reactions: {
            like: 0,
            dislike: 0,
            userReaction: null
          }
        }
      });
    }
  } catch (error) {
    console.error('Error creating review:', error);
    return NextResponse.json(
      { error: 'Failed to create review' },
      { status: 500 }
    );
  }
}
