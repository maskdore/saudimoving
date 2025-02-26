import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/mongodb';
import { searchPlaces, getNextPageResults } from '@/lib/google-places';
import { getMockCityBySlug, getMockServiceBySlug, getMockPlaces } from '@/lib/mock-data';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    // Get query parameters
    const citySlug = searchParams.get('citySlug');
    const serviceSlug = searchParams.get('serviceSlug');
    const nextPageToken = searchParams.get('nextPageToken');
    const forceRefresh = searchParams.get('forceRefresh') === 'true';
    const limit = parseInt(searchParams.get('limit') || '10', 10); // Default to 10 results
    
    if (!citySlug || !serviceSlug) {
      return NextResponse.json(
        { error: 'City slug and service slug are required' },
        { status: 400 }
      );
    }
    
    try {
      // Try to connect to MongoDB and get data
      // Connect to primary database for cities and services
      const { db: primaryDb } = await connectToDatabase('cities');
      
      // Get city and service from database
      const city = await primaryDb.collection('cities').findOne({ englishSlug: citySlug });
      const service = await primaryDb.collection('services').findOne({ englishSlug: serviceSlug });
      
      if (!city || !service) {
        return NextResponse.json(
          { error: 'City or service not found' },
          { status: 404 }
        );
      }
      
      let result;
      
      if (nextPageToken) {
        // Get next page of results
        result = await getNextPageResults(citySlug, serviceSlug, nextPageToken);
      } else {
        // Search for places
        result = await searchPlaces(
          city.arabicName,
          service.arabicName,
          citySlug,
          serviceSlug,
          forceRefresh
        );
      }
      
      // Limit the results to the specified limit
      if (result && result.results) {
        result.results = result.results.slice(0, limit);
      }
      
      return NextResponse.json(result);
    } catch (dbError) {
      console.error('MongoDB connection error, using mock data:', dbError);
      
      // Use mock data as fallback
      const mockCity = getMockCityBySlug(citySlug);
      const mockService = getMockServiceBySlug(serviceSlug);
      
      if (!mockCity || !mockService) {
        return NextResponse.json(
          { error: 'City or service not found in mock data' },
          { status: 404 }
        );
      }
      
      // Get mock places
      const mockPlacesData = getMockPlaces(citySlug, serviceSlug, limit);
      
      // Format the response to match the Google Places API response
      const result = {
        results: mockPlacesData.map(place => ({
          place_id: place._id,
          name: place.name,
          formatted_address: place.address,
          rating: place.rating,
          user_ratings_total: place.reviews,
          photos: place.photos ? place.photos.map(photo => ({ photo_reference: photo })) : [],
          geometry: {
            location: place.location
          },
          website: place.website,
          formatted_phone_number: place.phone
        })),
        next_page_token: null, // No pagination in mock data
        source: 'mock'
      };
      
      return NextResponse.json(result);
    }
  } catch (error) {
    console.error('Error in places API route:', error);
    return NextResponse.json(
      { error: 'Failed to fetch places' },
      { status: 500 }
    );
  }
}
