import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/mongodb';
import { getMockCities } from '@/lib/mock-data';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    // Get query parameters
    const limit = parseInt(searchParams.get('limit') || '100');
    const page = parseInt(searchParams.get('page') || '1');
    const skip = (page - 1) * limit;
    const search = searchParams.get('search') || '';
    
    try {
      // Try to connect to MongoDB
      const { db } = await connectToDatabase();
      
      // Build query
      const query: any = {};
      if (search) {
        query.$or = [
          { arabicName: { $regex: search, $options: 'i' } },
          { englishSlug: { $regex: search, $options: 'i' } },
        ];
      }
      
      // Get cities
      const cities = await db
        .collection('cities')
        .find(query)
        .sort({ arabicName: 1 })
        .skip(skip)
        .limit(limit)
        .toArray();
      
      // Get total count
      const total = await db.collection('cities').countDocuments(query);
      
      return NextResponse.json({
        cities,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit),
        },
      });
    } catch (dbError) {
      console.error('MongoDB connection error, using mock data:', dbError);
      
      // Use mock data as fallback
      let mockCitiesData = getMockCities();
      
      // Apply search filter if provided
      if (search) {
        const searchLower = search.toLowerCase();
        mockCitiesData = mockCitiesData.filter(city => 
          city.arabicName.includes(search) || 
          city.englishSlug.toLowerCase().includes(searchLower)
        );
      }
      
      // Apply pagination
      const total = mockCitiesData.length;
      const cities = mockCitiesData.slice(skip, skip + limit);
      
      return NextResponse.json({
        cities,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit),
        },
        source: 'mock'
      });
    }
  } catch (error) {
    console.error('Error in cities API route:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cities' },
      { status: 500 }
    );
  }
}
