import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/mongodb';
import { getMockServices } from '@/lib/mock-data';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    // Get query parameters
    const limit = parseInt(searchParams.get('limit') || '100');
    const page = parseInt(searchParams.get('page') || '1');
    const skip = (page - 1) * limit;
    const search = searchParams.get('search') || '';
    const category = searchParams.get('category') || '';
    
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
