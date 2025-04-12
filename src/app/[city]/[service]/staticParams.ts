// Generate static params function for Next.js static export
import { getMockCities, getMockServices } from '@/lib/mock-data';

export function generateStaticParams() {
  // Get all cities and top services
  const cities = getMockCities(); // Get all cities (default limit is 287)
  
  // Get top 10 most popular services
  const topServices = getMockServices()
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 10)
    .map(service => service.englishSlug);
  
  // Generate all combinations for the top services
  const params = [];
  
  // Generate combinations for all cities with top services
  for (const city of cities) {
    for (const serviceSlug of topServices) {
      params.push({
        city: city.englishSlug,
        service: serviceSlug
      });
    }
  }
  
  return params;
}
