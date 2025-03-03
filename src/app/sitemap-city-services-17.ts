import { MetadataRoute } from 'next';
import { getMockCities, getMockServices } from '@/lib/mock-data';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://saudimoving.com'; // Replace with your actual domain
  const currentDate = new Date();

  // Get all cities and services from mock data
  const cities = getMockCities();
  const services = getMockServices();
  
  // Calculate total combinations and how many per file
  const totalCombinations = cities.length * services.length;
  const combinationsPerFile = 1000;
  const totalFiles = Math.ceil(totalCombinations / combinationsPerFile);
  
  console.log(`Generating sitemap-city-services-17 with total combinations: ${totalCombinations}, files needed: ${totalFiles}`);

  // Generate city-service combinations for this file (first 1000)
  // For the first file (index 1), we get combinations 0 to 999
  const startIndex = 16000;
  const endIndex = Math.min(startIndex + combinationsPerFile, totalCombinations);
  
  const cityServiceRoutes = [];
  let combinationIndex = 0;
  
  // Generate all combinations in a specific range
  for (const city of cities) {
    for (const service of services) {
      // Only include combinations in the current range
      if (combinationIndex >= startIndex && combinationIndex < endIndex) {
        cityServiceRoutes.push({
          url: `${baseUrl}/${city.englishSlug}/${service.englishSlug}`,
          lastModified: currentDate,
          changeFrequency: 'weekly' as const,
          priority: 0.7,
        });
      }
      
      combinationIndex++;
      
      // Stop once we've reached the end index for this file
      if (combinationIndex >= endIndex) {
        break;
      }
    }
    
    // Also stop the outer loop if we've reached the end index
    if (combinationIndex >= endIndex) {
      break;
    }
  }

  return cityServiceRoutes;
} 