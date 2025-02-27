import { Client, Language } from '@googlemaps/google-maps-services-js';
import * as database from './db/database';

// Initialize Google Maps client
const googleMapsClient = new Client({});

// Google Places API key
const GOOGLE_PLACES_API_KEY = process.env.GOOGLE_PLACES_API_KEY || 'AIzaSyATvZ4XzErB6VgEL1TbIThyiN7xCAAn_5I';

// Log the API key (masked for security)
console.log(`Using Google Places API Key: ${GOOGLE_PLACES_API_KEY.substring(0, 8)}...`);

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
    console.log(`searchPlaces called for ${cityName}/${serviceName} (${citySlug}/${serviceSlug}), forceRefresh=${forceRefresh}`);
    
    // Find cached results if not forcing refresh
    if (!forceRefresh) {
      console.log(`Checking cache for ${citySlug}/${serviceSlug}`);
      const cachedResults = await database.findOneDocument('places', {
        citySlug,
        serviceSlug,
        expiresAt: { $gt: new Date() } // Only return if not expired
      });
      
      if (cachedResults) {
        console.log(`Using cached Google Places results for ${citySlug}/${serviceSlug} with ${cachedResults.results?.length || 0} results`);
        return cachedResults;
      }
      console.log(`No valid cache found for ${citySlug}/${serviceSlug}`);
    } else {
      console.log(`Force refresh requested for ${citySlug}/${serviceSlug}, skipping cache`);
    }
    
    // Format the query as specified: {service-name} في {city-name}
    const query = `${serviceName} في ${cityName}`;
    console.log(`Formatted query: "${query}"`);
    
    // Call Google Places API with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000); // Increased to 25 second timeout
    
    console.log(`Calling Google Places API textSearch with query: "${query}"`);
    const response = await googleMapsClient.textSearch({
      params: {
        query,
        key: GOOGLE_PLACES_API_KEY,
        language: 'ar' as Language, // Arabic results
        region: 'sa', // Saudi Arabia
      },
      timeout: 25000, // Increased to 25 second timeout
    }).catch(error => {
      console.error(`Google Places API textSearch error for "${query}":`, error);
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
    
    console.log(`Google Places API textSearch response status: ${response.data.status}, found ${response.data.results?.length || 0} results`);
    
    // Log the first result for debugging if there's only one
    if (response.data.results?.length === 1) {
      console.log('Single result details:', JSON.stringify(response.data.results[0]));
    }
    
    if (response.data.status === 'OK' || response.data.status === 'ZERO_RESULTS') {
      console.log(`Processing ${response.data.results?.length || 0} results to get detailed information`);
      
      // Get detailed information for each place
      const enhancedResults = await Promise.all(
        response.data.results.map(async (place, index) => {
          try {
            console.log(`Getting details for place ${index + 1}/${response.data.results.length}: ${place.name} (${place.place_id})`);
            
            // Get place details with timeout
            const detailsController = new AbortController();
            const detailsTimeoutId = setTimeout(() => detailsController.abort(), 15000); // Increased to 15 second timeout
            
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
              timeout: 15000, // Increased to 15 second timeout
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
            
            console.log(`Place details response status for ${place.name}: ${detailsResponse.data.status}`);
            
            if (detailsResponse.data.status === 'OK') {
              // Merge the place details with the original place data
              console.log(`Successfully got details for ${place.name}`);
              return {
                ...place,
                ...detailsResponse.data.result,
              };
            }
            
            console.log(`Failed to get details for ${place.name}, using basic data only`);
            return place;
          } catch (error) {
            console.error(`Error fetching details for place ${place.place_id}:`, error);
            return place;
          }
        })
      );
      
      console.log(`Enhanced ${enhancedResults.length} results with details`);
      
      // Store the results with TTL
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
      
      console.log(`Storing ${enhancedResults.length} results in database for ${citySlug}/${serviceSlug}`);
      
      // Use upsert to update if exists or insert if not
      await database.updateDocument('places', 
        { citySlug, serviceSlug },
        placeData
      );
      
      console.log(`Successfully stored results for ${citySlug}/${serviceSlug}`);
      return placeData;
    } else {
      console.error(`Google Places API error for "${query}": ${response.data.status}`);
      throw new Error(`Google Places API error: ${response.data.status}`);
    }
  } catch (error) {
    console.error(`Error searching places for ${citySlug}/${serviceSlug}:`, error);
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
    console.log(`getNextPageResults called for ${citySlug}/${serviceSlug} with token: ${nextPageToken.substring(0, 10)}...`);
    
    // Call Google Places API with next page token and timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000); // Increased to 25 second timeout
    
    console.log(`Calling Google Places API textSearch with next page token`);
    const response = await googleMapsClient.textSearch({
      params: {
        query: '', // Empty query is required when using pagetoken
        pagetoken: nextPageToken,
        key: GOOGLE_PLACES_API_KEY,
      },
      timeout: 25000, // Increased to 25 second timeout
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
    
    console.log(`Google Places API next page response status: ${response.data.status}, found ${response.data.results?.length || 0} results`);
    
    // Log the first result for debugging if there's only one
    if (response.data.results?.length === 1) {
      console.log('Single result details:', JSON.stringify(response.data.results[0]));
    }
    
    if (response.data.status === 'OK' || response.data.status === 'ZERO_RESULTS') {
      // Get the existing document
      console.log(`Finding existing document for ${citySlug}/${serviceSlug}`);
      const existingDoc = await database.findOneDocument('places', {
        citySlug,
        serviceSlug,
      });
      
      if (!existingDoc) {
        console.error(`No existing document found for ${citySlug}/${serviceSlug}`);
        throw new Error('No existing document found for next page results');
      }
      
      console.log(`Found existing document with ${existingDoc.results?.length || 0} results`);
      
      // Get detailed information for each place
      console.log(`Processing ${response.data.results?.length || 0} new results to get detailed information`);
      const enhancedResults = await Promise.all(
        response.data.results.map(async (place, index) => {
          try {
            console.log(`Getting details for place ${index + 1}/${response.data.results.length}: ${place.name} (${place.place_id})`);
            
            // Get place details with timeout
            const detailsController = new AbortController();
            const detailsTimeoutId = setTimeout(() => detailsController.abort(), 15000); // Increased to 15 second timeout
            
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
              timeout: 15000, // Increased to 15 second timeout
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
            
            console.log(`Place details response status for ${place.name}: ${detailsResponse.data.status}`);
            
            if (detailsResponse.data.status === 'OK') {
              // Merge the place details with the original place data
              console.log(`Successfully got details for ${place.name}`);
              return {
                ...place,
                ...detailsResponse.data.result,
              };
            }
            
            console.log(`Failed to get details for ${place.name}, using basic data only`);
            return place;
          } catch (error) {
            console.error(`Error fetching details for place ${place.place_id}:`, error);
            return place;
          }
        })
      );
      
      console.log(`Enhanced ${enhancedResults.length} new results with details`);
      
      // Append the new results to the existing results
      const updatedResults = [...existingDoc.results, ...enhancedResults];
      console.log(`Combined results: ${updatedResults.length} (${existingDoc.results.length} existing + ${enhancedResults.length} new)`);
      
      // Update the document
      console.log(`Updating document for ${citySlug}/${serviceSlug} with ${updatedResults.length} total results`);
      await database.updateDocument('places',
        { citySlug, serviceSlug },
        {
          results: updatedResults,
          nextPageToken: response.data.next_page_token || null,
          updatedAt: new Date(),
        }
      );
      
      console.log(`Successfully updated document for ${citySlug}/${serviceSlug}`);
      return {
        ...existingDoc,
        results: updatedResults,
        nextPageToken: response.data.next_page_token,
      };
    } else {
      console.error(`Google Places API error with next page token: ${response.data.status}`);
      throw new Error(`Google Places API error: ${response.data.status}`);
    }
  } catch (error) {
    console.error(`Error getting next page results for ${citySlug}/${serviceSlug}:`, error);
    throw error;
  }
}

/**
 * Check for places that need to be refreshed (7 days before expiration)
 * This can be run as a background job
 */
export async function refreshExpiringSoonPlaces() {
  try {
    // Calculate the date 7 days from now
    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);
    
    // Find places that will expire in the next 7 days
    const expiringSoonPlaces = await database.findDocuments('places', {
      expiresAt: {
        $lt: sevenDaysFromNow,
        $gt: new Date(), // Not expired yet
      },
    });
    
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
