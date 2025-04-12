import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/database';

// GET handler for fetching review summary
export async function GET(req: NextRequest) {
  try {
    // Get query parameters
    const url = new URL(req.url);
    const companyId = url.searchParams.get('company_id');
    const cityId = url.searchParams.get('city_id');
    
    // Validate parameters
    if (!companyId && !cityId) {
      return NextResponse.json(
        { error: 'Either company_id or city_id is required' },
        { status: 400 }
      );
    }
    
    // Connect to database
    const { db, type } = await connectToDatabase();
    
    if (type === 'mongodb') {
      // MongoDB implementation
      
      // Prepare filter
      const filter: Record<string, any> = { status: 'approved' };
      
      if (companyId) {
        filter.company_id = companyId;
      }
      
      if (cityId) {
        filter.city_id = cityId;
      }
      
      // Count total number of reviews matching the filter
      let totalReviews = 0;
      try {
        totalReviews = await db.collection('reviews').countDocuments(filter);
      } catch (error) {
        console.error('Error counting reviews:', error);
        // Fallback to 0 if countDocuments fails
      }
      
      // Calculate average rating
      let averageRating = 0;
      
      if (totalReviews > 0) {
        const ratingResult = await db.collection('reviews').aggregate([
          { $match: filter },
          { $group: { _id: null, average: { $avg: '$rating' } } }
        ]).toArray();
        
        if (ratingResult.length > 0) {
          averageRating = ratingResult[0].average;
        }
      }
      
      // Count reviews by rating
      const ratingCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      
      const ratingCountsResult = await db.collection('reviews').aggregate([
        { $match: filter },
        { $group: { _id: '$rating', count: { $sum: 1 } } }
      ]).toArray();
      
      ratingCountsResult.forEach((item: any) => {
        ratingCounts[item._id] = item.count;
      });
      
      return NextResponse.json({
        averageRating,
        totalReviews,
        ratingCounts
      });
    } else {
      // Firestore implementation
      
      // Prepare query
      let query = db.collection('reviews').where('status', '==', 'approved');
      
      if (companyId) {
        query = query.where('company_id', '==', companyId);
      }
      
      if (cityId) {
        query = query.where('city_id', '==', cityId);
      }
      
      // Fetch reviews
      const snapshot = await query.get();
      
      // Calculate summary data
      const totalReviews = snapshot.size;
      let totalRating = 0;
      const ratingCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      
      snapshot.forEach((doc: any) => {
        const review = doc.data();
        const rating = review.rating;
        
        totalRating += rating;
        ratingCounts[rating] = (ratingCounts[rating] || 0) + 1;
      });
      
      const averageRating = totalReviews > 0 ? totalRating / totalReviews : 0;
      
      return NextResponse.json({
        averageRating,
        totalReviews,
        ratingCounts
      });
    }
  } catch (error) {
    console.error('Error fetching review summary:', error);
    return NextResponse.json(
      { error: 'Failed to fetch review summary' },
      { status: 500 }
    );
  }
}
