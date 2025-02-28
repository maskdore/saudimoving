import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { connectToDatabase } from '@/lib/db/database';

// Route segment config
export const dynamic = 'force-dynamic';

// GET handler for fetching reviews for admin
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
    
    // Get query parameters
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const limit = parseInt(url.searchParams.get('limit') || '10', 10);
    const status = url.searchParams.get('status');
    const search = url.searchParams.get('search');
    
    // Connect to database
    const { db, type } = await connectToDatabase();
    
    if (type === 'mongodb') {
      // MongoDB implementation
      const skip = (page - 1) * limit;
      
      // Prepare filter
      const filter: Record<string, any> = {};
      
      if (status && status !== 'all') {
        filter.status = status;
      }
      
      if (search) {
        filter.$or = [
          { content: { $regex: search, $options: 'i' } }
        ];
      }
      
      // Fetch reviews
      const reviews = await db.collection('reviews')
        .find(filter)
        .sort({ created_at: -1 })
        .skip(skip)
        .limit(limit)
        .toArray();
      
      // Count total reviews for pagination
      const totalReviews = await db.collection('reviews').countDocuments(filter);
      
      // Fetch additional data for reviews
      const userIds = [...new Set(reviews.map((review: any) => review.user_id))];
      const companyIds = [...new Set(reviews.map((review: any) => review.company_id))];
      const cityIds = [...new Set(reviews.map((review: any) => review.city_id))];
      
      // Fetch users
      const users = userIds.length > 0
        ? await db.collection('users')
            .find({ _id: { $in: userIds } })
            .project({ _id: 1, name: 1, image: 1 })
            .toArray()
        : [];
      
      // Fetch companies
      const companies = companyIds.length > 0
        ? await db.collection('companies')
            .find({ _id: { $in: companyIds } })
            .project({ _id: 1, name: 1 })
            .toArray()
        : [];
      
      // Fetch cities
      const cities = cityIds.length > 0
        ? await db.collection('cities')
            .find({ _id: { $in: cityIds } })
            .project({ _id: 1, name: 1 })
            .toArray()
        : [];
      
      // Create maps for quick lookup
      const userMap = users.reduce((map: Record<string, { name: string; image?: string }>, user: any) => {
        map[user._id] = { name: user.name, image: user.image };
        return map;
      }, {});
      
      const companyMap = companies.reduce((map: Record<string, { name: string }>, company: any) => {
        map[company._id] = { name: company.name };
        return map;
      }, {});
      
      const cityMap = cities.reduce((map: Record<string, { name: string }>, city: any) => {
        map[city._id] = { name: city.name };
        return map;
      }, {});
      
      // Enhance reviews with additional data
      const enhancedReviews = reviews.map((review: any) => ({
        ...review,
        user: userMap[review.user_id],
        company: companyMap[review.company_id],
        city: cityMap[review.city_id]
      }));
      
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
      let query = db.collection('reviews');
      
      // Apply filters
      if (status && status !== 'all') {
        query = query.where('status', '==', status);
      }
      
      // Note: Firestore doesn't support regex search directly
      // For search functionality, consider using a dedicated search service
      // or implement client-side filtering
      
      // Fetch reviews with pagination
      const snapshot = await query
        .orderBy('created_at', 'desc')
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
      
      // Filter by search term if provided (client-side filtering)
      const filteredReviews = search
        ? reviews.filter((review: any) => 
            review.content.toLowerCase().includes(search.toLowerCase())
          )
        : reviews;
      
      // Fetch additional data for reviews
      const userIds = [...new Set(filteredReviews.map((review: any) => review.user_id))];
      const companyIds = [...new Set(filteredReviews.map((review: any) => review.company_id))];
      const cityIds = [...new Set(filteredReviews.map((review: any) => review.city_id))];
      
      // Fetch users
      const userPromises = userIds.map(userId => 
        db.collection('users').doc(userId).get()
      );
      
      // Fetch companies
      const companyPromises = companyIds.map(companyId => 
        db.collection('companies').doc(companyId).get()
      );
      
      // Fetch cities
      const cityPromises = cityIds.map(cityId => 
        db.collection('cities').doc(cityId).get()
      );
      
      // Wait for all promises to resolve
      const [userDocs, companyDocs, cityDocs] = await Promise.all([
        Promise.all(userPromises),
        Promise.all(companyPromises),
        Promise.all(cityPromises)
      ]);
      
      // Create maps for quick lookup
      const userMap = userDocs.reduce((map, doc) => {
        if (doc.exists) {
          const data = doc.data();
          map[doc.id] = { name: data.name, image: data.image };
        }
        return map;
      }, {} as Record<string, { name: string; image?: string }>);
      
      const companyMap = companyDocs.reduce((map, doc) => {
        if (doc.exists) {
          const data = doc.data();
          map[doc.id] = { name: data.name };
        }
        return map;
      }, {} as Record<string, { name: string }>);
      
      const cityMap = cityDocs.reduce((map, doc) => {
        if (doc.exists) {
          const data = doc.data();
          map[doc.id] = { name: data.name };
        }
        return map;
      }, {} as Record<string, { name: string }>);
      
      // Enhance reviews with additional data
      const enhancedReviews = filteredReviews.map((review: any) => ({
        ...review,
        user: userMap[review.user_id],
        company: companyMap[review.company_id],
        city: cityMap[review.city_id]
      }));
      
      // Count total reviews for pagination
      // Note: This is an approximation for Firestore
      const countQuery = status && status !== 'all'
        ? db.collection('reviews').where('status', '==', status)
        : db.collection('reviews');
      
      const countSnapshot = await countQuery.get();
      const totalReviews = countSnapshot.size;
      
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
    console.error('Error fetching admin reviews:', error);
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}
