import { Client, PlaceInputType, Language } from '@googlemaps/google-maps-services-js';
import { connectToDatabase } from './db/mongodb';
import Place from '../models/Place';

// Initialize Google Maps client
const googleMapsClient = new Client({});

// Google Places API key
const GOOGLE_PLACES_API_KEY = process.env.GOOGLE_PLACES_API_KEY || 'AIzaSyATvZ4XzErB6VgEL1TbIThyiN7xCAAn_5I';

/**
 * Search for places using Google Places API
 * @param cityName Arabic city name
 * @param serviceName Arabic service name
 * @param citySlug English city slug
 * @param serviceSlug English service slug
 * @param forceRefresh Force refresh the cache
 */
export async function searchPlaces(
  cityName: string,
  serviceName: string,
  citySlug: string,
  serviceSlug: string,
  forceRefresh = false
) {
  try {
    // Connect to the secondary database for places collection
    const { db } = await connectToDatabase('places');
    
    // Check if we have cached results
    if (!forceRefresh) {
      const cachedResults = await db.collection('places').findOne({
        citySlug,
        serviceSlug,
        expiresAt: { $gt: new Date() } // Only return if not expired
      });
      
      if (cachedResults) {
        console.log('Using cached Google Places results');
        return cachedResults;
      }
    }
    
    // Format the query as specified: {service-name} في {city-name}
    const query = `${serviceName} في ${cityName}`;
    
    // Call Google Places API with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout
    
    const response = await googleMapsClient.textSearch({
      params: {
        query,
        key: GOOGLE_PLACES_API_KEY,
        language: 'ar' as Language, // Arabic results
        region: 'sa', // Saudi Arabia
      },
      timeout: 15000, // 15 second timeout
    }).catch(error => {
      console.error('Google Places API error:', error);
      // Return a minimal response structure to avoid breaking the code
      return {
        data: {
          status: 'TIMEOUT_ERROR',
          results: [],
          next_page_token: null
        }
      };
    });
    
    clearTimeout(timeoutId);
    
    if (response.data.status === 'OK' || response.data.status === 'ZERO_RESULTS') {
      // Get detailed information for each place
      const enhancedResults = await Promise.all(
        response.data.results.map(async (place) => {
          try {
            // Get place details with timeout
            const detailsController = new AbortController();
            const detailsTimeoutId = setTimeout(() => detailsController.abort(), 10000); // 10 second timeout
            
            const detailsResponse = await googleMapsClient.placeDetails({
              params: {
                place_id: place.place_id || '',
                key: GOOGLE_PLACES_API_KEY,
                language: 'ar' as Language,
                fields: [
                  'name',
                  'formatted_phone_number',
                  'international_phone_number',
                  'website',
                  'url',
                  'opening_hours',
                  'types',
                ],
              },
              timeout: 10000, // 10 second timeout
            }).catch(error => {
              console.error(`Error fetching details for place ${place.place_id}:`, error);
              // Return a minimal response structure
              return {
                data: {
                  status: 'TIMEOUT_ERROR',
                  result: {}
                }
              };
            });
            
            clearTimeout(detailsTimeoutId);
            
            if (detailsResponse.data.status === 'OK') {
              // Merge the place details with the original place data
              return {
                ...place,
                ...detailsResponse.data.result,
              };
            }
            
            return place;
          } catch (error) {
            console.error(`Error fetching details for place ${place.place_id}:`, error);
            return place;
          }
        })
      );
      
      // Store the results in MongoDB with TTL
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 180); // 6 months from now
      
      const placeData = {
        citySlug,
        serviceSlug,
        query,
        results: enhancedResults,
        nextPageToken: response.data.next_page_token,
        status: response.data.status,
        expiresAt,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      // Use upsert to update if exists or insert if not
      await db.collection('places').updateOne(
        { citySlug, serviceSlug },
        { $set: placeData },
        { upsert: true }
      );
      
      return placeData;
    } else {
      console.error('Google Places API error:', response.data.status);
      throw new Error(`Google Places API error: ${response.data.status}`);
    }
  } catch (error) {
    console.error('Error searching places:', error);
    throw error;
  }
}

/**
 * Get more results using the next page token
 * @param citySlug English city slug
 * @param serviceSlug English service slug
 * @param nextPageToken Next page token from previous request
 */
export async function getNextPageResults(
  citySlug: string,
  serviceSlug: string,
  nextPageToken: string
) {
  try {
    // Connect to the secondary database for places collection
    const { db } = await connectToDatabase('places');
    
    // Call Google Places API with next page token and timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout
    
    const response = await googleMapsClient.textSearch({
      params: {
        query: '', // Empty query is required when using pagetoken
        pagetoken: nextPageToken,
        key: GOOGLE_PLACES_API_KEY,
      },
      timeout: 15000, // 15 second timeout
    }).catch(error => {
      console.error('Google Places API error with next page token:', error);
      // Return a minimal response structure to avoid breaking the code
      return {
        data: {
          status: 'TIMEOUT_ERROR',
          results: [],
          next_page_token: null
        }
      };
    });
    
    clearTimeout(timeoutId);
    
    if (response.data.status === 'OK' || response.data.status === 'ZERO_RESULTS') {
      // Get the existing document
      const existingDoc = await db.collection('places').findOne({
        citySlug,
        serviceSlug,
      });
      
      if (!existingDoc) {
        throw new Error('No existing document found for next page results');
      }
      
      // Get detailed information for each place
      const enhancedResults = await Promise.all(
        response.data.results.map(async (place) => {
          try {
            // Get place details with timeout
            const detailsController = new AbortController();
            const detailsTimeoutId = setTimeout(() => detailsController.abort(), 10000); // 10 second timeout
            
            const detailsResponse = await googleMapsClient.placeDetails({
              params: {
                place_id: place.place_id || '',
                key: GOOGLE_PLACES_API_KEY,
                language: 'ar' as Language,
                fields: [
                  'name',
                  'formatted_phone_number',
                  'international_phone_number',
                  'website',
                  'url',
                  'opening_hours',
                  'types',
                ],
              },
              timeout: 10000, // 10 second timeout
            }).catch(error => {
              console.error(`Error fetching details for place ${place.place_id}:`, error);
              // Return a minimal response structure
              return {
                data: {
                  status: 'TIMEOUT_ERROR',
                  result: {}
                }
              };
            });
            
            clearTimeout(detailsTimeoutId);
            
            if (detailsResponse.data.status === 'OK') {
              // Merge the place details with the original place data
              return {
                ...place,
                ...detailsResponse.data.result,
              };
            }
            
            return place;
          } catch (error) {
            console.error(`Error fetching details for place ${place.place_id}:`, error);
            return place;
          }
        })
      );
      
      // Append the new results to the existing results
      const updatedResults = [...existingDoc.results, ...enhancedResults];
      
      // Update the document
      await db.collection('places').updateOne(
        { citySlug, serviceSlug },
        {
          $set: {
            results: updatedResults,
            nextPageToken: response.data.next_page_token || null,
            updatedAt: new Date(),
          },
        }
      );
      
      return {
        ...existingDoc,
        results: updatedResults,
        nextPageToken: response.data.next_page_token,
      };
    } else {
      console.error('Google Places API error:', response.data.status);
      throw new Error(`Google Places API error: ${response.data.status}`);
    }
  } catch (error) {
    console.error('Error getting next page results:', error);
    throw error;
  }
}

/**
 * Check for places that need to be refreshed (7 days before expiration)
 * This can be run as a background job
 */
export async function refreshExpiringSoonPlaces() {
  try {
    // Connect to the secondary database for places collection
    const { db } = await connectToDatabase('places');
    
    // Calculate the date 7 days from now
    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);
    
    // Find places that will expire in the next 7 days
    const expiringSoonPlaces = await db.collection('places')
      .find({
        expiresAt: {
          $lt: sevenDaysFromNow,
          $gt: new Date(), // Not expired yet
        },
      })
      .toArray();
    
    console.log(`Found ${expiringSoonPlaces.length} places that need refreshing`);
    
    // Refresh each place
    for (const place of expiringSoonPlaces) {
      try {
        // Get the city and service names from the query
        const queryParts = place.query.split(' في ');
        if (queryParts.length === 2) {
          const serviceName = queryParts[0];
          const cityName = queryParts[1];
          
          console.log(`Refreshing ${serviceName} في ${cityName}`);
          
          // Force refresh the place
          await searchPlaces(
            cityName,
            serviceName,
            place.citySlug,
            place.serviceSlug,
            true
          );
        }
      } catch (error) {
        console.error(`Error refreshing place ${place.citySlug}/${place.serviceSlug}:`, error);
      }
    }
    
    console.log('Finished refreshing expiring places');
  } catch (error) {
    console.error('Error refreshing expiring places:', error);
  }
}
