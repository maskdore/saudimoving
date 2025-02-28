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

// Mock data for testing
const mockCities = [
  { englishSlug: 'riyadh', arabicName: 'الرياض' },
  { englishSlug: 'jeddah', arabicName: 'جدة' },
  { englishSlug: 'makkah', arabicName: 'مكة المكرمة' },
  { englishSlug: 'dammam', arabicName: 'الدمام' },
  { englishSlug: 'khobar', arabicName: 'الخبر' },
];

const mockServices = [
  { englishSlug: 'furniture-moving', arabicName: 'نقل أثاث' },
  { englishSlug: 'furniture-moving-company', arabicName: 'شركة نقل أثاث' },
  { englishSlug: 'furniture-storage', arabicName: 'تخزين أثاث' },
  { englishSlug: 'furniture-packaging', arabicName: 'تغليف أثاث' },
];

const mockPosts = [
  { slug: 'moving-tips', date: '2023-01-01', featured: true },
  { slug: 'furniture-care', date: '2023-02-01', featured: false },
  { slug: 'packing-guide', date: '2023-03-01', featured: true },
];

const mockCategories = [
  { slug: 'moving', name: 'Moving' },
  { slug: 'packing', name: 'Packing' },
  { slug: 'storage', name: 'Storage' },
];

const mockAuthors = [
  { id: 'john-doe', name: 'John Doe' },
  { id: 'jane-smith', name: 'Jane Smith' },
];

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
