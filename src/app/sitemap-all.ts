import { MetadataRoute } from 'next';
import { connectToDatabase } from '@/lib/db/mongodb';
import { getMockCities, getMockServices } from '@/lib/mock-data';
import posts from '@/data/blog/posts';
import categories from '@/data/blog/categories';
import authors from '@/data/blog/authors';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://saudimoving.com'; // Replace with your actual domain

  // Static routes
  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cities`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/calculator`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/add-company`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/authors`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    },
  ];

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

  // Generate city routes
  const cityRoutes = cities.map((city) => ({
    url: `${baseUrl}/${city.englishSlug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // Generate city-service routes - all in one file
  const cityServiceRoutes = [];
  
  // Loop through all combinations
  for (const city of cities) {
    for (const service of services) {
      cityServiceRoutes.push({
        url: `${baseUrl}/${city.englishSlug}/${service.englishSlug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      });
    }
  }

  // Generate blog post routes
  const blogPostRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.lastModified ? new Date(post.lastModified) : new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: post.featured ? 0.8 : 0.7,
  }));

  // Generate blog category routes
  const blogCategoryRoutes = categories.map((category) => ({
    url: `${baseUrl}/blog/category/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Generate blog author routes
  const blogAuthorRoutes = authors.map((author) => ({
    url: `${baseUrl}/blog/author/${author.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Log the total number of URLs
  const totalUrls = staticRoutes.length + cityRoutes.length + cityServiceRoutes.length + 
                    blogPostRoutes.length + blogCategoryRoutes.length + blogAuthorRoutes.length;
  
  console.log(`Sitemap statistics:`);
  console.log(`Total URLs: ${totalUrls}`);
  console.log(`Static Pages: ${staticRoutes.length}`);
  console.log(`City Pages: ${cityRoutes.length}`);
  console.log(`City-Service Pages: ${cityServiceRoutes.length} (${cities.length} cities × ${services.length} services)`);
  console.log(`Blog Pages: ${blogPostRoutes.length + blogCategoryRoutes.length + blogAuthorRoutes.length} (${blogPostRoutes.length} posts, ${blogCategoryRoutes.length} categories, ${blogAuthorRoutes.length} authors)`);

  // Combine all routes
  return [
    ...staticRoutes, 
    ...cityRoutes, 
    ...cityServiceRoutes,
    ...blogPostRoutes,
    ...blogCategoryRoutes,
    ...blogAuthorRoutes
  ];
}
