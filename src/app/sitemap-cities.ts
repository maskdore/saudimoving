import { MetadataRoute } from 'next';
import { connectToDatabase } from '@/lib/db/mongodb';
import { getMockCities } from '@/lib/mock-data';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://saudimoving.com'; // Replace with your actual domain

  // Get all cities
  let cities = [];

  try {
    // Try to get data from MongoDB
    const { db } = await connectToDatabase();
    
    // Get all cities
    cities = await db
      .collection('cities')
      .find({})
      .sort({ arabicName: 1 })
      .toArray();
  } catch (error) {
    console.error('Error fetching cities for sitemap, using mock data:', error);
    
    // Use mock data as fallback
    cities = getMockCities();
  }

  // Generate city routes
  return cities.map((city) => ({
    url: `${baseUrl}/${city.englishSlug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));
}
