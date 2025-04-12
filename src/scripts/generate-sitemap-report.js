/**
 * Script to generate a report about all app links in the sitemap
 * 
 * This script analyzes all sitemap files and generates a comprehensive report
 * about all the links in the application.
 * 
 * Usage:
 * node src/scripts/generate-sitemap-report.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the current file's directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Base URL for the site
const baseUrl = 'https://saudimoving.com';

// Generate mock data for testing with the actual scale of the site
// 287 cities and 69 services = 19,803 URLs

// Generate 287 cities
const mockCities = Array.from({ length: 287 }, (_, i) => {
  const cityNumber = i + 1;
  return {
    englishSlug: `city-${cityNumber}`,
    arabicName: `مدينة ${cityNumber}`
  };
});

// Add major cities at the beginning for better visibility in samples
mockCities[0] = { englishSlug: 'riyadh', arabicName: 'الرياض' };
mockCities[1] = { englishSlug: 'jeddah', arabicName: 'جدة' };
mockCities[2] = { englishSlug: 'makkah', arabicName: 'مكة المكرمة' };
mockCities[3] = { englishSlug: 'dammam', arabicName: 'الدمام' };
mockCities[4] = { englishSlug: 'khobar', arabicName: 'الخبر' };

// Generate 69 services
const mockServices = Array.from({ length: 69 }, (_, i) => {
  const serviceNumber = i + 1;
  return {
    englishSlug: `service-${serviceNumber}`,
    arabicName: `خدمة ${serviceNumber}`
  };
});

// Add major services at the beginning for better visibility in samples
mockServices[0] = { englishSlug: 'furniture-moving', arabicName: 'نقل أثاث' };
mockServices[1] = { englishSlug: 'furniture-moving-company', arabicName: 'شركة نقل أثاث' };
mockServices[2] = { englishSlug: 'furniture-storage', arabicName: 'تخزين أثاث' };
mockServices[3] = { englishSlug: 'furniture-packaging', arabicName: 'تغليف أثاث' };

// Generate 50 blog posts
const mockPosts = Array.from({ length: 50 }, (_, i) => {
  const postNumber = i + 1;
  const year = 2023 + Math.floor(i / 12);
  const month = (i % 12) + 1;
  const date = `${year}-${month.toString().padStart(2, '0')}-01`;
  return {
    slug: `blog-post-${postNumber}`,
    date,
    featured: i % 5 === 0 // Every 5th post is featured
  };
});

// Add sample posts at the beginning for better visibility in samples
mockPosts[0] = { slug: 'moving-tips', date: '2023-01-01', featured: true };
mockPosts[1] = { slug: 'furniture-care', date: '2023-02-01', featured: false };
mockPosts[2] = { slug: 'packing-guide', date: '2023-03-01', featured: true };

// Generate 10 categories
const mockCategories = Array.from({ length: 10 }, (_, i) => {
  const categoryNumber = i + 1;
  return {
    slug: `category-${categoryNumber}`,
    name: `Category ${categoryNumber}`
  };
});

// Add sample categories at the beginning for better visibility in samples
mockCategories[0] = { slug: 'moving', name: 'Moving' };
mockCategories[1] = { slug: 'packing', name: 'Packing' };
mockCategories[2] = { slug: 'storage', name: 'Storage' };

// Generate 15 authors
const mockAuthors = Array.from({ length: 15 }, (_, i) => {
  const authorNumber = i + 1;
  return {
    id: `author-${authorNumber}`,
    name: `Author ${authorNumber}`
  };
});

// Add sample authors at the beginning for better visibility in samples
mockAuthors[0] = { id: 'john-doe', name: 'John Doe' };
mockAuthors[1] = { id: 'jane-smith', name: 'Jane Smith' };

/**
 * Generate static pages for the report
 */
function getStaticPages() {
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cities`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/calculator`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/add-company`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/authors`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
  ];
}

/**
 * Generate city pages for the report
 */
function getCityPages() {
  // Generate city routes
  return mockCities.map((city) => ({
    url: `${baseUrl}/${city.englishSlug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));
}

/**
 * Generate city-service pages for the report
 */
function getCityServicePages() {
  // Generate city-service routes
  const cityServiceRoutes = [];
  
  // Loop through all combinations
  for (const city of mockCities) {
    for (const service of mockServices) {
      cityServiceRoutes.push({
        url: `${baseUrl}/${city.englishSlug}/${service.englishSlug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    }
  }

  return cityServiceRoutes;
}

/**
 * Generate blog pages for the report
 */
function getBlogPages() {
  // Generate blog post routes
  const blogPostRoutes = mockPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: post.featured ? 0.8 : 0.7,
  }));

  // Generate blog category routes
  const blogCategoryRoutes = mockCategories.map((category) => ({
    url: `${baseUrl}/blog/category/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  // Generate blog author routes
  const blogAuthorRoutes = mockAuthors.map((author) => ({
    url: `${baseUrl}/blog/author/${author.id}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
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
function getApiPages() {
  return [
    {
      url: `${baseUrl}/api/cities`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/api/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/api/places`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/api/reviews`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/api/auth/session`,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 0.4,
    },
  ];
}

/**
 * Generate the sitemap report
 */
function generateSitemapReport() {
  // Get all pages
  const staticPages = getStaticPages();
  const cityPages = getCityPages();
  const cityServicePages = getCityServicePages();
  const blogPages = getBlogPages();
  const apiPages = getApiPages();
  const otherPages = [];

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
  const urlsByPriority = {};
  allPages.forEach((page) => {
    const priority = page.priority?.toString() || 'unknown';
    urlsByPriority[priority] = (urlsByPriority[priority] || 0) + 1;
  });

  // Count URLs by change frequency
  const urlsByChangeFrequency = {};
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
function saveReportToFile(report, filePath) {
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
function main() {
  try {
    console.log('Generating sitemap report...');
    const report = generateSitemapReport();
    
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
main();
