import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/mongodb';

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { db } = await connectToDatabase();
    const slug = params.slug;
    
    // Get city from database
    const city = await db.collection('cities').findOne({ englishSlug: slug });
    
    if (!city) {
      return NextResponse.json(
        { error: 'City not found' },
        { status: 404 }
      );
    }
    
    // Get services available in this city
    const services = await db
      .collection('services')
      .find()
      .sort({ arabicName: 1 })
      .toArray();
    
    // Get places count for each service in this city
    const placesCountPromises = services.map(async (service: any) => {
      const count = await db.collection('places').countDocuments({
        citySlug: slug,
        serviceSlug: service.englishSlug,
      });
      
      return {
        ...service,
        placesCount: count,
      };
    });
    
    const servicesWithPlacesCount = await Promise.all(placesCountPromises);
    
    return NextResponse.json({
      city,
      services: servicesWithPlacesCount,
    });
  } catch (error) {
    console.error('Error fetching city:', error);
    return NextResponse.json(
      { error: 'Failed to fetch city' },
      { status: 500 }
    );
  }
}
