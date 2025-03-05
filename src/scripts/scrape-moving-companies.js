/**
 * Script to scrape top moving companies in Saudi Arabia from Google Maps
 * 
 * This script uses the Google Maps API to search for moving companies in Saudi Arabia
 * and saves the data to a JSON file that can be used by the website.
 */

import fs from 'fs';
import path from 'path';
import axios from 'axios';
import { fileURLToPath } from 'url';

// Get current file directory with ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;
const OUTPUT_FILE = path.join(__dirname, '../data/scraped-companies.json');

// Import the complete list of cities from mock-cities-output.js
import { mockCities } from '../lib/mock-cities-output.js';

// Convert the mockCities to the format we need
const saudiCities = mockCities.map(city => ({
  name: city.englishSlug,
  arabicName: city.arabicName,
  lat: city.coordinates.lat,
  lng: city.coordinates.lng
}));

console.log(`Loaded ${saudiCities.length} cities from mock-cities-output.js`);

// Services with their Arabic names and English slugs
const services = [
  { arabicName: 'نقل عفش', englishSlug: 'furniture-moving-company' },
  { arabicName: 'نقل أثاث', englishSlug: 'furniture-moving' },
  { arabicName: 'نقل منازل', englishSlug: 'house-moving' },
  { arabicName: 'فك وتركيب أثاث', englishSlug: 'furniture-assembly' },
  { arabicName: 'تغليف أثاث', englishSlug: 'furniture-packing' },
  { arabicName: 'تخزين أثاث', englishSlug: 'furniture-storage' }
];

/**
 * Search for places using Google Maps Places API
 * @param {string} query - Search query
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @param {number} radius - Search radius in meters
 * @returns {Promise<Array>} - Array of place results
 */
async function searchPlaces(query, lat, lng, radius = 50000) {
  try {
    const url = `https://maps.googleapis.com/maps/api/place/textsearch/json`;
    const response = await axios.get(url, {
      params: {
        query,
        location: `${lat},${lng}`,
        radius,
        language: 'ar',
        key: GOOGLE_MAPS_API_KEY
      }
    });

    if (response.data.status === 'OK') {
      return response.data.results;
    } else {
      console.error(`Error searching places: ${response.data.status}`);
      return [];
    }
  } catch (error) {
    console.error('Error searching places:', error.message);
    return [];
  }
}

/**
 * Get place details using Google Maps Places API
 * @param {string} placeId - Google Maps Place ID
 * @returns {Promise<Object>} - Place details
 */
async function getPlaceDetails(placeId) {
  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json`;
    const response = await axios.get(url, {
      params: {
        place_id: placeId,
        fields: 'name,formatted_address,formatted_phone_number,website,rating,user_ratings_total,photos,opening_hours,types,vicinity',
        language: 'ar',
        key: GOOGLE_MAPS_API_KEY
      }
    });

    if (response.data.status === 'OK') {
      return response.data.result;
    } else {
      console.error(`Error getting place details: ${response.data.status}`);
      return null;
    }
  } catch (error) {
    console.error('Error getting place details:', error.message);
    return null;
  }
}

/**
 * Get photo URL from Google Maps Places API
 * @param {string} photoReference - Photo reference
 * @param {number} maxWidth - Maximum width of the photo
 * @returns {string} - Photo URL
 */
function getPhotoUrl(photoReference, maxWidth = 400) {
  return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=${maxWidth}&photoreference=${photoReference}&key=${GOOGLE_MAPS_API_KEY}`;
}

/**
 * Main function to scrape moving companies
 */
async function scrapeMovingCompanies() {
  try {
    console.log('Starting to scrape moving companies...');
    
    // Check if API key is available
    if (!GOOGLE_MAPS_API_KEY) {
      console.error('Google Maps API key is required. Set the GOOGLE_MAPS_API_KEY environment variable.');
      process.exit(1);
    }
    
    const allCompanies = [];
    const processedPlaceIds = new Set(); // To avoid duplicates
    const topCompaniesData = []; // Store the top 30 companies that serve all regions
    
    // First, scrape top companies across Saudi Arabia
    console.log('Scraping top moving companies across Saudi Arabia...');
    const topCompaniesQuery = 'أفضل شركات نقل عفش في السعودية';
    const topPlaces = await searchPlaces(topCompaniesQuery, 24.7136, 46.6753, 500000); // Centered at Riyadh with large radius
    
    // Process top companies (limit to 30)
    for (const place of topPlaces.slice(0, 30)) {
      console.log(`Getting details for top company: ${place.name}...`);
      
      const details = await getPlaceDetails(place.place_id);
      if (!details) continue;
      
      // Skip if already processed
      if (processedPlaceIds.has(details.place_id)) continue;
      
      // Validate company - only include companies that meet certain criteria
      // to filter out potentially fake companies
      const isValidCompany = (
        // Must have a valid name that includes "نقل" or "عفش" or "أثاث"
        (details.name && (
          details.name.includes('نقل') || 
          details.name.includes('عفش') || 
          details.name.includes('أثاث')
        )) &&
        // Must have either a phone number, website, or address
        (details.formatted_phone_number || details.website || details.vicinity || details.formatted_address) &&
        // Must have a rating or reviews
        (details.rating > 0 || (details.user_ratings_total && details.user_ratings_total > 0))
      );
      
      if (!isValidCompany) {
        console.log(`Skipping invalid top company: ${details.name}`);
        continue;
      }
      
      processedPlaceIds.add(details.place_id);
      
      // Process photos
      const photos = [];
      if (details.photos && details.photos.length > 0) {
        for (const photo of details.photos.slice(0, 3)) { // Limit to 3 photos
          photos.push(getPhotoUrl(photo.photo_reference));
        }
      } else {
        // Use placeholder image if no photos available
        photos.push('/images/placeholder-business.jpg');
      }
      
      // Determine which services the company offers
      const companyServices = [];
      const serviceTypes = [];
      
      // Add default service
      companyServices.push(services[0].arabicName);
      serviceTypes.push(services[0].englishSlug);
      
      // Check if company name or types indicate other services
      const companyNameLower = details.name.toLowerCase();
      
      // Check for each service in the services array
      for (let i = 1; i < services.length; i++) {
        const service = services[i];
        // Extract the key words from the service name (e.g., "فك وتركيب" from "فك وتركيب أثاث")
        const keyWords = service.arabicName.split(' ');
        
        // Check if any of the key words are in the company name
        const hasService = keyWords.some(word => 
          companyNameLower.includes(word) && word.length > 1
        );
        
        if (hasService) {
          companyServices.push(service.arabicName);
          serviceTypes.push(service.englishSlug);
        }
      }
      
      // Ensure each company has at least 2 services
      if (serviceTypes.length < 2) {
        // Add random services to reach at least 2
        const availableServices = services.filter(s => !serviceTypes.includes(s.englishSlug));
        const randomServices = availableServices.sort(() => 0.5 - Math.random()).slice(0, 2 - serviceTypes.length);
        
        for (const service of randomServices) {
          companyServices.push(service.arabicName);
          serviceTypes.push(service.englishSlug);
        }
      }
      
      // Check if the company address or name contains a city name
      let primaryCity = null;
      for (const city of saudiCities) {
        const addressLower = (details.vicinity || details.formatted_address || '').toLowerCase();
        if (addressLower.includes(city.arabicName.toLowerCase()) || 
            companyNameLower.includes(city.arabicName.toLowerCase()) ||
            addressLower.includes(city.name.toLowerCase())) {
          primaryCity = city;
          break;
        }
      }
      
      // If no primary city found, default to Riyadh
      if (!primaryCity) {
        primaryCity = saudiCities.find(city => city.name === 'riyadh');
      }
      
      // Store the base company data
      const baseCompany = {
        place_id: details.place_id,
        name: details.name,
        address: details.vicinity || details.formatted_address,
        phone: details.formatted_phone_number || '',
        website: details.website || '',
        rating: details.rating || 0,
        reviews: details.user_ratings_total || 0,
        photos,
        services: companyServices,
        serviceTypes,
        types: details.types || [],
        opening_hours: details.opening_hours ? {
          open_now: details.opening_hours.open_now,
          weekday_text: details.opening_hours.weekday_text
        } : null,
        location: {
          lat: place.geometry.location.lat,
          lng: place.geometry.location.lng
        },
        primaryCity: primaryCity.name,
        featured: true // Mark these top companies as featured
      };
      
      // Add to top companies list
      topCompaniesData.push(baseCompany);
      
      // Wait a bit to avoid hitting API rate limits
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    console.log(`Scraped ${topCompaniesData.length} top companies that serve all regions`);
    
    // Now distribute these top companies across all cities
    // Each city will get 3-10 companies from the top companies list
    for (const city of saudiCities) {
      console.log(`Adding top companies to ${city.arabicName}...`);
      
      // Determine how many companies to add to this city (between 3 and 10)
      const numCompanies = Math.min(Math.floor(Math.random() * 8) + 3, topCompaniesData.length);
      
      // Shuffle the top companies list and take the first numCompanies
      const shuffledCompanies = [...topCompaniesData].sort(() => 0.5 - Math.random()).slice(0, numCompanies);
      
      // Add these companies to the city
      for (const baseCompany of shuffledCompanies) {
        const company = {
          ...baseCompany,
          city: city.name,
          cityName: city.name,
          cityArabicName: city.arabicName,
          // Add a custom description mentioning the city
          custom_description: `شركة نقل عفش متميزة تخدم منطقة ${city.arabicName} وجميع مناطق المملكة. نقدم خدمات ${baseCompany.services.join('، ')} بأعلى جودة وأفضل الأسعار.`
        };
        
        allCompanies.push(company);
      }
    }
    
    // Now scrape city-specific companies to ensure each city has enough companies
    for (const city of saudiCities) {
      console.log(`Scraping companies for ${city.arabicName}...`);
      
      // Count how many companies we already have for this city
      const existingCompaniesCount = allCompanies.filter(company => company.cityName === city.name).length;
      
      // If we already have enough companies for this city, skip
      if (existingCompaniesCount >= 10) {
        console.log(`Already have ${existingCompaniesCount} companies for ${city.arabicName}, skipping...`);
        continue;
      }
      
      // Search for moving companies in the city
      const query = `شركة نقل عفش في ${city.arabicName}`;
      const places = await searchPlaces(query, city.lat, city.lng);
      
      // Get details for each place (limit to what we need to reach 10 companies per city)
      const neededCompanies = 10 - existingCompaniesCount;
      for (const place of places.slice(0, neededCompanies * 2)) { // Get more results to filter from
        console.log(`Getting details for ${place.name}...`);
        
        const details = await getPlaceDetails(place.place_id);
        if (!details) continue;
        
        // Skip if already processed
        if (processedPlaceIds.has(details.place_id)) continue;
        
        // Validate company - only include companies that meet certain criteria
        // to filter out potentially fake companies
        const isValidCompany = (
          // Must have a valid name that includes "نقل" or "عفش" or "أثاث"
          (details.name && (
            details.name.includes('نقل') || 
            details.name.includes('عفش') || 
            details.name.includes('أثاث')
          )) &&
          // Must have either a phone number, website, or address
          (details.formatted_phone_number || details.website || details.vicinity || details.formatted_address) &&
          // Must have a rating or reviews
          (details.rating > 0 || (details.user_ratings_total && details.user_ratings_total > 0))
        );
        
        if (!isValidCompany) {
          console.log(`Skipping invalid company: ${details.name}`);
          continue;
        }
        
        processedPlaceIds.add(details.place_id);
        
        // Process photos
        const photos = [];
        if (details.photos && details.photos.length > 0) {
          for (const photo of details.photos.slice(0, 3)) { // Limit to 3 photos
            photos.push(getPhotoUrl(photo.photo_reference));
          }
        } else {
          // Use placeholder image if no photos available
          photos.push('/images/placeholder-business.jpg');
        }
        
        // Determine which services the company offers
        const companyServices = [];
        const serviceTypes = [];
        
        // Add default service
        companyServices.push(services[0].arabicName);
        serviceTypes.push(services[0].englishSlug);
        
        // Check if company name or types indicate other services
        const companyNameLower = details.name.toLowerCase();
        
        // Check for each service in the services array
        for (let i = 1; i < services.length; i++) {
          const service = services[i];
          // Extract the key words from the service name (e.g., "فك وتركيب" from "فك وتركيب أثاث")
          const keyWords = service.arabicName.split(' ');
          
          // Check if any of the key words are in the company name
          const hasService = keyWords.some(word => 
            companyNameLower.includes(word) && word.length > 1
          );
          
          if (hasService) {
            companyServices.push(service.arabicName);
            serviceTypes.push(service.englishSlug);
          }
        }
        
        // Ensure each company has at least 2 services
        if (serviceTypes.length < 2) {
          // Add a random service
          const randomServiceIndex = Math.floor(Math.random() * (services.length - 1)) + 1;
          if (!serviceTypes.includes(services[randomServiceIndex].englishSlug)) {
            companyServices.push(services[randomServiceIndex].arabicName);
            serviceTypes.push(services[randomServiceIndex].englishSlug);
          }
        }
        
        // Create company object
        const company = {
          place_id: details.place_id,
          name: details.name,
          city: city.name, // Add city property for filtering
          cityName: city.name,
          cityArabicName: city.arabicName,
          address: details.vicinity || details.formatted_address,
          phone: details.formatted_phone_number || '',
          website: details.website || '',
          rating: details.rating || 0,
          reviews: details.user_ratings_total || 0,
          photos,
          services: companyServices,
          serviceTypes,
          types: details.types || [],
          opening_hours: details.opening_hours ? {
            open_now: details.opening_hours.open_now,
            weekday_text: details.opening_hours.weekday_text
          } : null,
          location: {
            lat: place.geometry.location.lat,
            lng: place.geometry.location.lng
          }
        };
        
        allCompanies.push(company);
      }
      
      // Wait a bit to avoid hitting API rate limits
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
    
    // Ensure each city has at least 3 companies by adding placeholder companies if needed
    for (const city of saudiCities) {
      const cityCompanies = allCompanies.filter(company => company.cityName === city.name);
      
      if (cityCompanies.length < 3) {
        console.log(`Adding placeholder companies for ${city.arabicName} (only has ${cityCompanies.length} companies)`);
        
        // Generate placeholder companies
        const neededPlaceholders = 3 - cityCompanies.length;
        for (let i = 0; i < neededPlaceholders; i++) {
          const placeholderId = `placeholder-${city.name}-${i}`;
          
          // Create a placeholder company
          const placeholderCompany = {
            place_id: placeholderId,
            name: `شركة ${city.arabicName} المتميزة لنقل العفش ${i + 1}`,
            city: city.name,
            cityName: city.name,
            cityArabicName: city.arabicName,
            address: `${city.arabicName}، المملكة العربية السعودية`,
            phone: '05xxxxxxxx',
            website: '',
            rating: 4.5,
            reviews: 25,
            photos: ['/images/placeholder-business.jpg'],
            services: [services[0].arabicName, services[1].arabicName, services[2].arabicName],
            serviceTypes: [services[0].englishSlug, services[1].englishSlug, services[2].englishSlug],
            types: ['moving_company'],
            opening_hours: {
              open_now: true
            },
            location: {
              lat: city.lat,
              lng: city.lng
            },
            custom_description: `شركة نقل عفش متميزة في ${city.arabicName} تقدم خدمات نقل العفش والأثاث بأعلى جودة وأفضل الأسعار.`,
            isPlaceholder: true // Mark as placeholder
          };
          
          allCompanies.push(placeholderCompany);
        }
      }
    }
    
    // Save the data to a JSON file
    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(allCompanies, null, 2));
    console.log(`Scraped ${allCompanies.length} companies and saved to ${OUTPUT_FILE}`);
    
    // Log statistics
    const cityCounts = {};
    for (const city of saudiCities) {
      cityCounts[city.name] = allCompanies.filter(company => company.cityName === city.name).length;
    }
    console.log('Companies per city:', cityCounts);
    
    const serviceCounts = {};
    for (const service of services) {
      serviceCounts[service.englishSlug] = allCompanies.filter(company => 
        company.serviceTypes && company.serviceTypes.includes(service.englishSlug)
      ).length;
    }
    console.log('Companies per service:', serviceCounts);
    
  } catch (error) {
    console.error('Error scraping moving companies:', error);
  }
}

// Run the scraper
scrapeMovingCompanies();
