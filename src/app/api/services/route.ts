import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/mongodb';
import { getMockServices } from '@/lib/mock-data';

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
    let category = '';
    
    try {
      // This will throw an error during static generation
      const searchParams = request.nextUrl.searchParams;
      
      // Get query parameters
      limit = parseInt(searchParams.get('limit') || '100');
      page = parseInt(searchParams.get('page') || '1');
      skip = (page - 1) * limit;
      search = searchParams.get('search') || '';
      category = searchParams.get('category') || '';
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
      if (category) {
        query.category = category;
      }
      
      // Get services
      const services = await db
        .collection('services')
        .find(query)
        .sort({ arabicName: 1 })
        .skip(skip)
        .limit(limit)
        .toArray();
      
      // Get total count
      const total = await db.collection('services').countDocuments(query);
      
      return NextResponse.json({
        services,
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
      let mockServicesData = getMockServices();
      
      // Apply search filter if provided
      if (search) {
        const searchLower = search.toLowerCase();
        mockServicesData = mockServicesData.filter(service => 
          service.arabicName.includes(search) || 
          service.englishSlug.toLowerCase().includes(searchLower)
        );
      }
      
      // Apply category filter if provided
      if (category) {
        mockServicesData = mockServicesData.filter(service => 
          service.category === category
        );
      }
      
      // Apply pagination
      const total = mockServicesData.length;
      const services = mockServicesData.slice(skip, skip + limit);
      
      return NextResponse.json({
        services,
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
    console.error('Error in services API route:', error);
    return NextResponse.json(
      { error: 'Failed to fetch services' },
      { status: 500 }
    );
  }
}
