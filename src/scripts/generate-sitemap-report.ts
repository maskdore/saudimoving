/**
 * Script to generate a report about all app links in the sitemap
 * 
 * This script analyzes all sitemap files and generates a comprehensive report
 * about all the links in the application.
 * 
 * Usage:
 * ts-node src/scripts/generate-sitemap-report.ts
 */

import fs from 'fs';
import path from 'path';
import { connectToDatabase } from '../lib/db/mongodb';
import { getMockCities, getMockServices } from '../lib/mock-data';
import posts from '../data/blog/posts';
import categories from '../data/blog/categories';
import authors from '../data/blog/authors';

// Base URL for the site
const baseUrl = 'https://saudimoving.com';

// Interface for sitemap URL
interface SitemapUrl {
  url: string;
  lastModified?: Date;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

// Interface for sitemap report
interface SitemapReport {
  totalUrls: number;
  staticPages: SitemapUrl[];
  cityPages: SitemapUrl[];
  cityServicePages: SitemapUrl[];
  blogPages: SitemapUrl[];
  apiPages: SitemapUrl[];
  otherPages: SitemapUrl[];
  urlsByPriority: Record<string, number>;
  urlsByChangeFrequency: Record<string, number>;
}

/**
 * Generate static pages for the report
 */
function getStaticPages(): SitemapUrl[] {
  return [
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
}

/**
 * Generate city pages for the report
 */
async function getCityPages(): Promise<SitemapUrl[]> {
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
    console.error('Error fetching cities for sitemap report, using mock data:', error);
    
    // Use mock data as fallback
    cities = getMockCities();
  }

  // Generate city routes
  return cities.map((city) => ({
    url: `${baseUrl}/${city.englishSlug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));
}

/**
 * Generate city-service pages for the report
 */
async function getCityServicePages(): Promise<SitemapUrl[]> {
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
    console.error('Error fetching data for sitemap report, using mock data:', error);
    
    // Use mock data as fallback
    cities = getMockCities();
    services = getMockServices();
  }

  // Generate city-service routes
  const cityServiceRoutes: SitemapUrl[] = [];
  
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

  return cityServiceRoutes;
}

/**
 * Generate blog pages for the report
 */
function getBlogPages(): SitemapUrl[] {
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

  // Combine all blog-related routes
  return [
    ...blogPostRoutes,
    ...blogCategoryRoutes,
    ...blogAuthorRoutes
  ];
}

/**
 * Generate API pages for the report
 */
function getApiPages(): SitemapUrl[] {
  return [
    {
      url: `${baseUrl}/api/cities`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/api/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/api/places`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/api/reviews`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/api/auth/session`,
      lastModified: new Date(),
      changeFrequency: 'hourly' as const,
      priority: 0.4,
    },
  ];
}

/**
 * Generate the sitemap report
 */
async function generateSitemapReport(): Promise<SitemapReport> {
  // Get all pages
  const staticPages = getStaticPages();
  const cityPages = await getCityPages();
  const cityServicePages = await getCityServicePages();
  const blogPages = getBlogPages();
  const apiPages = getApiPages();
  const otherPages: SitemapUrl[] = [];

  // Combine all pages
  const allPages = [
    ...staticPages,
    ...cityPages,
    ...cityServicePages,
    ...blogPages,
    ...apiPages,
    ...otherPages,
  ];

  // Count URLs by priority
  const urlsByPriority: Record<string, number> = {};
  allPages.forEach((page) => {
    const priority = page.priority?.toString() || 'unknown';
    urlsByPriority[priority] = (urlsByPriority[priority] || 0) + 1;
  });

  // Count URLs by change frequency
  const urlsByChangeFrequency: Record<string, number> = {};
  allPages.forEach((page) => {
    const frequency = page.changeFrequency || 'unknown';
    urlsByChangeFrequency[frequency] = (urlsByChangeFrequency[frequency] || 0) + 1;
  });

  // Create the report
  return {
    totalUrls: allPages.length,
    staticPages,
    cityPages,
    cityServicePages,
    blogPages,
    apiPages,
    otherPages,
    urlsByPriority,
    urlsByChangeFrequency,
  };
}

/**
 * Save the report to a file
 */
function saveReportToFile(report: SitemapReport, filePath: string): void {
  // Create a formatted report
  const formattedReport = {
    generatedAt: new Date().toISOString(),
    summary: {
      totalUrls: report.totalUrls,
      staticPages: report.staticPages.length,
      cityPages: report.cityPages.length,
      cityServicePages: report.cityServicePages.length,
      blogPages: report.blogPages.length,
      apiPages: report.apiPages.length,
      otherPages: report.otherPages.length,
    },
    urlsByPriority: report.urlsByPriority,
    urlsByChangeFrequency: report.urlsByChangeFrequency,
    sampleUrls: {
      staticPages: report.staticPages.slice(0, 5),
      cityPages: report.cityPages.slice(0, 5),
      cityServicePages: report.cityServicePages.slice(0, 5),
      blogPages: report.blogPages.slice(0, 5),
      apiPages: report.apiPages.slice(0, 5),
    },
  };

  // Save the report to a file
  fs.writeFileSync(filePath, JSON.stringify(formattedReport, null, 2));
  console.log(`Sitemap report saved to ${filePath}`);
}

/**
 * Main function
 */
async function main() {
  try {
    console.log('Generating sitemap report...');
    const report = await generateSitemapReport();
    
    // Create the reports directory if it doesn't exist
    const reportsDir = path.join(process.cwd(), 'reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir);
    }
    
    // Save the report to a file
    const filePath = path.join(reportsDir, `sitemap-report-${new Date().toISOString().split('T')[0]}.json`);
    saveReportToFile(report, filePath);
    
    // Print a summary to the console
    console.log('\nSitemap Report Summary:');
    console.log(`Total URLs: ${report.totalUrls}`);
    console.log(`Static Pages: ${report.staticPages.length}`);
    console.log(`City Pages: ${report.cityPages.length}`);
    console.log(`City-Service Pages: ${report.cityServicePages.length}`);
    console.log(`Blog Pages: ${report.blogPages.length}`);
    console.log(`API Pages: ${report.apiPages.length}`);
    console.log(`Other Pages: ${report.otherPages.length}`);
    
    console.log('\nURLs by Priority:');
    Object.entries(report.urlsByPriority).forEach(([priority, count]) => {
      console.log(`  ${priority}: ${count}`);
    });
    
    console.log('\nURLs by Change Frequency:');
    Object.entries(report.urlsByChangeFrequency).forEach(([frequency, count]) => {
      console.log(`  ${frequency}: ${count}`);
    });
  } catch (error) {
    console.error('Error generating sitemap report:', error);
  }
}

// Run the main function
main().catch(console.error);
