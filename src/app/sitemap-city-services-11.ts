import { MetadataRoute } from 'next';
import { connectToDatabase } from '@/lib/db/mongodb';
import { getMockCities, getMockServices } from '@/lib/mock-data';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://saudimoving.com'; // Replace with your actual domain

  // Get all cities and services
  let cities = [];
  let services = [];

  try {
    // Try to get data from MongoDB
    const { db } = await connectToDatabase();
    
    // Get all cities
    cities = await db
      .collection('cities')
      .find({})
      .sort({ arabicName: 1 })
      .toArray();
    
    // Get all services
    services = await db
      .collection('services')
      .find({})
      .sort({ arabicName: 1 })
      .toArray();
  } catch (error) {
    console.error('Error fetching data for sitemap, using mock data:', error);
    
    // Use mock data as fallback
    cities = getMockCities();
    services = getMockServices();
  }

  // Generate city-service routes - part 11 of 20
  const cityServiceRoutes = [];
  const totalCombinations = cities.length * services.length;
  const combinationsPerFile = Math.ceil(totalCombinations / 20);
  const startIndex = combinationsPerFile * 11;
  const endIndex = combinationsPerFile * 11;
  let count = 0;
  let included = 0;
  
  // Loop through all combinations
  for (const city of cities) {
    for (const service of services) {
      // Only include combinations in the current range
      if (count >= startIndex && count < endIndex) {
        cityServiceRoutes.push({
          url: `${baseUrl}/${city.englishSlug}/${service.englishSlug}`,
          lastModified: new Date(),
          changeFrequency: 'weekly' as const,
          priority: 0.7,
        });
        included++;
      }
      
      count++;
      
      // Stop once we've reached the end index
      if (count >= endIndex) {
        break;
      }
    }
    
    // If we've already reached the end index, break out of the outer loop too
    if (count >= endIndex) {
      break;
    }
  }

  console.log(`Sitemap city-services-11: Included ${included} combinations out of ${totalCombinations} total`);
  
  return cityServiceRoutes;
}
