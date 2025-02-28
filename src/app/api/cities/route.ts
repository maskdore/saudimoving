import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/mongodb';
import { getMockCities } from '@/lib/mock-data';

// Instead of using dynamic = 'force-dynamic', we'll use generateStaticParams
// to make this route compatible with output: 'export'
export async function generateStaticParams() {
  // Generate static params for the possible combinations
  // Since this is a GET route without path parameters, we just return an empty array
  return [{}];
}

export async function GET(request: NextRequest) {
  try {
    // Default values for static generation
    let limit = 100;
    let page = 1;
    let skip = 0;
    let search = '';
    
    try {
      // This will throw an error during static generation
      const searchParams = request.nextUrl.searchParams;
      
      // Get query parameters
      limit = parseInt(searchParams.get('limit') || '100');
      page = parseInt(searchParams.get('page') || '1');
      skip = (page - 1) * limit;
      search = searchParams.get('search') || '';
    } catch (paramError) {
      console.log('Using default parameters for static generation');
      // Continue with default values during static generation
    }
    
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
