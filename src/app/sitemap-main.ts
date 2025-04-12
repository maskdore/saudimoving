import { MetadataRoute } from 'next';
import { getMockCities, getMockServices } from '@/lib/mock-data';
import posts from '@/data/blog/posts';
import categories from '@/data/blog/categories';
import authors from '@/data/blog/authors';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://saudimoving.com'; // Replace with your actual domain
  const currentDate = new Date();

  // Static routes
  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cities`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/calculator`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/add-company`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/authors`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: currentDate,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    },
  ];

  // Get all cities and services from mock data
  const cities = getMockCities();
  const services = getMockServices();
  
  console.log(`Using mock data for sitemap: ${cities.length} cities and ${services.length} services`);

  // Generate city routes
  const cityRoutes = cities.map((city) => ({
    url: `${baseUrl}/${city.englishSlug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // City-service routes are now handled by separate sitemap files (sitemap-city-services-1.ts through sitemap-city-services-21.ts)
  // This is to keep each sitemap file under the recommended 1,000 URL limit
  // With 278 cities and 72 services, we have 20,016 combinations split across 21 files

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
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Generate blog author routes
  const blogAuthorRoutes = authors.map((author) => ({
    url: `${baseUrl}/blog/author/${author.id}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Combine all routes
  return [
    ...staticRoutes, 
    ...cityRoutes, 
    ...blogPostRoutes,
    ...blogCategoryRoutes,
    ...blogAuthorRoutes
  ];
}
