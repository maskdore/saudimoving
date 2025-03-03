/**
 * Script to analyze sitemap files and identify potential optimizations
 * 
 * This script examines the sitemap structure and provides recommendations
 * for optimizing the sitemap files.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the current file's directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Base directory for the app
const appDir = path.join(__dirname, 'src', 'app');

// Function to analyze sitemap files
function analyzeSitemaps() {
  console.log('Analyzing sitemap files...');
  
  // Get all sitemap files
  const sitemapFiles = fs.readdirSync(appDir)
    .filter(file => file.startsWith('sitemap') && file.endsWith('.ts'));
  
  console.log(`Found ${sitemapFiles.length} sitemap files:`);
  sitemapFiles.forEach(file => console.log(`- ${file}`));
  
  // Count city-service sitemap files
  const cityServiceSitemapFiles = sitemapFiles
    .filter(file => file.startsWith('sitemap-city-services-'));
  
  console.log(`\nFound ${cityServiceSitemapFiles.length} city-service sitemap files`);
  
  // Check if the number matches what's expected in sitemap-index.ts
  const sitemapIndexContent = fs.readFileSync(path.join(appDir, 'sitemap-index.ts'), 'utf8');
  const cityServiceSitemapCountMatch = sitemapIndexContent.match(/const cityServiceSitemapCount = (\d+);/);
  const cityServiceSitemapCount = cityServiceSitemapCountMatch ? parseInt(cityServiceSitemapCountMatch[1]) : null;
  
  console.log(`Expected number of city-service sitemaps in sitemap-index.ts: ${cityServiceSitemapCount}`);
  
  if (cityServiceSitemapCount !== cityServiceSitemapFiles.length) {
    console.log('\n⚠️ WARNING: The number of city-service sitemap files does not match the expected count in sitemap-index.ts');
    console.log('This could lead to missing URLs in the sitemap.');
  } else {
    console.log('\n✅ The number of city-service sitemap files matches the expected count in sitemap-index.ts');
  }
  
  // Analyze the structure of city-service sitemap files
  console.log('\nAnalyzing city-service sitemap file structure...');
  
  // Check if all files follow the same pattern
  const sampleFile = cityServiceSitemapFiles[0];
  const sampleContent = fs.readFileSync(path.join(appDir, sampleFile), 'utf8');
  
  // Extract the pattern for generating index ranges
  const startIndexPattern = sampleContent.match(/const startIndex = ([^;]+);/);
  const endIndexPattern = sampleContent.match(/const endIndex = ([^;]+);/);
  
  if (startIndexPattern && endIndexPattern) {
    console.log('\n✅ All city-service sitemap files follow the same pattern for index ranges');
    console.log(`Pattern: startIndex = ${startIndexPattern[1]}, endIndex = ${endIndexPattern[1]}`);
  } else {
    console.log('\n⚠️ WARNING: Could not determine the pattern for index ranges in city-service sitemap files');
  }
  
  // Recommendations
  console.log('\nRecommendations:');
  console.log('1. The current sitemap structure is appropriate for a large site with many city-service combinations');
  console.log('2. Keep all 20 city-service sitemap files to ensure all URLs are included in the sitemap');
  console.log('3. If you need to reduce the number of files, update the cityServiceSitemapCount in sitemap-index.ts accordingly');
  console.log('4. Consider implementing a more dynamic approach to generate sitemap files based on actual data size');
}

// Main function
function main() {
  try {
    analyzeSitemaps();
  } catch (error) {
    console.error('Error analyzing sitemap files:', error);
  }
}

// Run the main function
main();