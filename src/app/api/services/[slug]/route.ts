import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/mongodb';
import { getMockServices } from '@/lib/mock-data';

export async function generateStaticParams() {
  try {
    // Try to get data from MongoDB
    const { db } = await connectToDatabase();
    
    // Get all services
    const services = await db
      .collection('services')
      .find({})
      .sort({ arabicName: 1 })
      .toArray();
    
    return services.map((service) => ({
      slug: service.englishSlug,
    }));
  } catch (error) {
    console.error('Error fetching services for static params:', error);
    
    // Use mock data as fallback
    const mockServices = getMockServices();
    return mockServices.map((service) => ({
      slug: service.englishSlug,
    }));
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { db } = await connectToDatabase();
    const slug = params.slug;
    
    // Get service from database
    const service = await db.collection('services').findOne({ englishSlug: slug });
    
    if (!service) {
      return NextResponse.json(
        { error: 'Service not found' },
        { status: 404 }
      );
    }
    
    // Get cities where this service is available
    const cities = await db
      .collection('cities')
      .find()
      .sort({ arabicName: 1 })
      .toArray();
    
    // Get places count for each city for this service
    const placesCountPromises = cities.map(async (city: any) => {
      let count = 0;
      try {
        count = await db.collection('places').countDocuments({
          citySlug: city.englishSlug,
          serviceSlug: slug,
        });
      } catch (error) {
        console.error(`Error counting places for service ${slug} in city ${city.englishSlug}:`, error);
        // Fallback to zero if countDocuments fails
        count = 0;
      }
      
      return {
        ...city,
        placesCount: count,
      };
    });
    
    const citiesWithPlacesCount = await Promise.all(placesCountPromises);
    
    return NextResponse.json({
      service,
      cities: citiesWithPlacesCount,
    });
  } catch (error) {
    console.error('Error fetching service:', error);
    return NextResponse.json(
      { error: 'Failed to fetch service' },
      { status: 500 }
    );
  }
}
