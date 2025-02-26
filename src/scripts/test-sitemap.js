/**
 * Test script to verify the sitemap
 * Run with: node src/scripts/test-sitemap.js
 */

const http = require('http');
const https = require('https');
const { parseStringPromise } = require('xml2js');

// Configuration
const LOCAL_URL = 'http://localhost:3001/sitemap.xml'; // Update port if needed
const PRODUCTION_URL = 'https://saudimoving.com/sitemap.xml'; // Update with your actual domain

// Use local URL for testing
const url = LOCAL_URL;

// Function to fetch the sitemap
async function fetchSitemap(url) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    
    client.get(url, (res) => {
      let data = '';
      
      // A chunk of data has been received
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      // The whole response has been received
      res.on('end', () => {
        resolve(data);
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

// Function to parse the sitemap XML
async function parseSitemap(xml) {
  try {
    const result = await parseStringPromise(xml);
    return result;
  } catch (error) {
    console.error('Error parsing sitemap XML:', error);
    throw error;
  }
}

// Main function
async function main() {
  try {
    console.log(`Fetching sitemap from ${url}...`);
    const xml = await fetchSitemap(url);
    
    console.log('Parsing sitemap XML...');
    const sitemap = await parseSitemap(xml);
    
    // Extract URLs from the sitemap
    const urls = sitemap.urlset.url;
    
    console.log(`\nSitemap contains ${urls.length} URLs:`);
    
    // Count URLs by type
    const staticPages = [
      'about', 'services', 'cities', 'calculator', 'add-company', 
      'blog', 'contact', 'faq', 'privacy', 'terms'
    ];
    
    const staticUrls = urls.filter(url => {
      const path = new URL(url.loc[0]).pathname;
      const segments = path.split('/').filter(Boolean);
      return segments.length === 0 || staticPages.includes(segments[0]);
    }).length;
    
    const cityUrls = urls.filter(url => {
      const path = new URL(url.loc[0]).pathname;
      const segments = path.split('/').filter(Boolean);
      return segments.length === 1 && !staticPages.includes(segments[0]);
    }).length;
    
    const serviceUrls = urls.filter(url => {
      const path = new URL(url.loc[0]).pathname;
      return path.split('/').filter(Boolean).length === 2;
    }).length;
    
    console.log(`- Static pages: ${staticUrls}`);
    console.log(`- City pages: ${cityUrls}`);
    console.log(`- Service pages: ${serviceUrls}`);
    
    // Print some example URLs
    console.log('\nExample URLs:');
    for (let i = 0; i < Math.min(5, urls.length); i++) {
      console.log(`- ${urls[i].loc[0]}`);
    }
    
    console.log('\nSitemap validation successful!');
  } catch (error) {
    console.error('Error testing sitemap:', error);
  }
}

// Run the main function
main();
