import { NextRequest, NextResponse } from 'next/server';
import * as database from '@/lib/db/database';
import { searchPlaces, getNextPageResults } from '@/lib/google-places';
import { getMockCityBySlug, getMockServiceBySlug, getMockPlaces, getMockCities, getMockServices } from '@/lib/mock-data';

// Add export config to make this route dynamic
export const dynamic = 'force-dynamic';

// Set a timeout for API requests
const API_TIMEOUT = 20000; // 20 seconds

export async function GET(request: NextRequest) {
  try {
    // Default values for static generation
    let citySlug = '';
    let serviceSlug = '';
    let nextPageToken = null;
    let forceRefresh = false;
    let limit = 10; // Default to 10 results
    let useMockData = false; // Force using mock data
    
    try {
      // This will throw an error during static generation
      const searchParams = request.nextUrl.searchParams;
      
      // Get query parameters
      citySlug = searchParams.get('citySlug') || '';
      serviceSlug = searchParams.get('serviceSlug') || '';
      nextPageToken = searchParams.get('nextPageToken');
      forceRefresh = searchParams.get('forceRefresh') === 'true';
      limit = parseInt(searchParams.get('limit') || '10', 10);
      useMockData = searchParams.get('useMockData') === 'true';
    } catch (paramError) {
      console.log('Using default parameters for static generation');
      // During static generation, we'll use mock data
      useMockData = true;
    }
    
    if (!citySlug || !serviceSlug) {
      return NextResponse.json(
        { error: 'City slug and service slug are required' },
        { status: 400 }
      );
    }
    
    // If mock data is explicitly requested, use it directly
    if (useMockData) {
      return NextResponse.json(getMockPlacesResponse(citySlug, serviceSlug, limit));
    }
    
    try {
      // Create a promise that will reject after the timeout
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Database connection timeout')), API_TIMEOUT);
      });
      
      // Try to connect to MongoDB and get data with a timeout
      const dbPromise = async () => {
        // Get city and service from database
        const city = await database.findOneDocument('cities', { englishSlug: citySlug });
        const service = await database.findOneDocument('services', { englishSlug: serviceSlug });
        
        if (!city || !service) {
          throw new Error('City or service not found');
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
        
        return { result, city, service };
      };
      
      // Race between the database operation and the timeout
      const { result } = await Promise.race([dbPromise(), timeoutPromise]) as any;
      
      // If no results were found, fall back to mock data
      if (!result || !result.results || result.results.length === 0) {
        console.log('No results found, falling back to mock data');
        return NextResponse.json(getMockPlacesResponse(citySlug, serviceSlug, limit));
      }
      
      return NextResponse.json(result);
    } catch (dbError) {
      console.error('MongoDB or Google Places API error, using mock data:', dbError);
      return NextResponse.json(getMockPlacesResponse(citySlug, serviceSlug, limit));
    }
  } catch (error) {
    console.error('Error in places API route:', error);
    // Even in case of a general error, try to return mock data
    try {
      const searchParams = request.nextUrl.searchParams;
      const citySlug = searchParams.get('citySlug');
      const serviceSlug = searchParams.get('serviceSlug');
      const limit = parseInt(searchParams.get('limit') || '10', 10);
      
      if (citySlug && serviceSlug) {
        return NextResponse.json(getMockPlacesResponse(citySlug, serviceSlug, limit));
      }
    } catch (mockError) {
      console.error('Failed to get mock data:', mockError);
    }
    
    return NextResponse.json(
      { error: 'Failed to fetch places', results: [] },
      { status: 500 }
    );
  }
}

// Helper function to get formatted mock places response
function getMockPlacesResponse(citySlug: string, serviceSlug: string, limit: number) {
  const mockCity = getMockCityBySlug(citySlug);
  const mockService = getMockServiceBySlug(serviceSlug);
  
  if (!mockCity || !mockService) {
    return {
      error: 'City or service not found in mock data',
      results: [],
      source: 'mock'
    };
  }
  
  // Get mock places
  const mockPlacesData = getMockPlaces(citySlug, serviceSlug, limit);
  
  // If no mock places found for this combination, try to get places for any service in this city
  if (mockPlacesData.length === 0) {
    // Try to find places for any service in this city
    const mockServices = getMockServices();
    let anyServiceMockPlaces: any[] = [];
    
    // Try each service until we find some places
    for (const service of mockServices) {
      const places = getMockPlaces(citySlug, service.englishSlug, limit);
      if (places.length > 0) {
        anyServiceMockPlaces = places;
        break;
      }
    }
    
    if (anyServiceMockPlaces.length > 0) {
      return formatMockPlacesResponse(anyServiceMockPlaces);
    }
    
    // If still no results, return places from any city and any service
    const mockCities = getMockCities();
    let anyPlaces: any[] = [];
    
    // Try each city and service until we find some places
    for (const city of mockCities) {
      for (const service of mockServices) {
        const places = getMockPlaces(city.englishSlug, service.englishSlug, limit);
        if (places.length > 0) {
          anyPlaces = places;
          break;
        }
      }
      if (anyPlaces.length > 0) break;
    }
    
    return formatMockPlacesResponse(anyPlaces);
  }
  
  return formatMockPlacesResponse(mockPlacesData);
}

// Helper function to format mock places data to match Google Places API response
function formatMockPlacesResponse(mockPlacesData: any[]) {
  return {
    results: mockPlacesData.map((place: any) => ({
      place_id: place._id,
      name: place.name,
      vicinity: place.address,
      formatted_address: place.address,
      rating: place.rating,
      user_ratings_total: place.reviews,
      photos: place.photos ? place.photos.map((photo: any) => 
        typeof photo === 'string' ? { photo_reference: photo } : photo
      ) : [],
      geometry: {
        location: place.location
      },
      website: place.website,
      formatted_phone_number: place.phone,
      types: ['moving_company', 'business_service', 'point_of_interest', 'establishment']
    })),
    next_page_token: null, // No pagination in mock data
    source: 'mock'
  };
}
