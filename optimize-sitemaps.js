/**
 * Script to optimize sitemap files by consolidating city-service sitemaps
 * 
 * This script creates a more efficient sitemap structure while maintaining all URLs.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the current file's directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Base directory for the app
const appDir = path.join(__dirname, 'src', 'app');

// Function to optimize sitemap files
async function optimizeSitemaps() {
  console.log('Optimizing sitemap files...');
  
  // Get all sitemap files
  const sitemapFiles = fs.readdirSync(appDir)
    .filter(file => file.startsWith('sitemap') && file.endsWith('.ts'));
  
  // Count city-service sitemap files
  const cityServiceSitemapFiles = sitemapFiles
    .filter(file => file.startsWith('sitemap-city-services-'));
  
  console.log(`Found ${cityServiceSitemapFiles.length} city-service sitemap files`);
  
  // Check if the number matches what's expected in sitemap-index.ts
  const sitemapIndexPath = path.join(appDir, 'sitemap-index.ts');
  const sitemapIndexContent = fs.readFileSync(sitemapIndexPath, 'utf8');
  const cityServiceSitemapCountMatch = sitemapIndexContent.match(/const cityServiceSitemapCount = (\d+);/);
  const cityServiceSitemapCount = cityServiceSitemapCountMatch ? parseInt(cityServiceSitemapCountMatch[1]) : null;
  
  // Calculate optimal number of sitemap files based on URL limits
  // Google's limit is 50,000 URLs per sitemap, but we'll use 10,000 to be safe
  const urlsPerSitemap = 10000;
  
  // Get the mock data to estimate total URLs
  const mockDataPath = path.join(__dirname, 'src', 'lib', 'mock-data.ts');
  const mockDataContent = fs.readFileSync(mockDataPath, 'utf8');
  
  // Extract city and service counts from mock data
  const cityCountMatch = mockDataContent.match(/cities\.length\s*:\s*(\d+)/);
  const serviceCountMatch = mockDataContent.match(/services\.length\s*:\s*(\d+)/);
  
  const cityCount = cityCountMatch ? parseInt(cityCountMatch[1]) : 287; // Default from comments
  const serviceCount = serviceCountMatch ? parseInt(serviceCountMatch[1]) : 69; // Default from comments
  
  const totalCombinations = cityCount * serviceCount;
  const optimalFileCount = Math.ceil(totalCombinations / urlsPerSitemap);
  
  console.log(`Total city-service combinations: ${totalCombinations}`);
  console.log(`Current sitemap file count: ${cityServiceSitemapCount}`);
  console.log(`Optimal sitemap file count: ${optimalFileCount}`);
  
  if (optimalFileCount < cityServiceSitemapCount) {
    console.log(`\nRecommendation: Reduce the number of sitemap files from ${cityServiceSitemapCount} to ${optimalFileCount}`);
    
    // Update the sitemap-index.ts file
    const updatedSitemapIndexContent = sitemapIndexContent.replace(
      /const cityServiceSitemapCount = \d+;/,
      `const cityServiceSitemapCount = ${optimalFileCount};`
    );
    
    // Create backup of the original file
    fs.writeFileSync(`${sitemapIndexPath}.bak`, sitemapIndexContent);
    console.log(`Created backup of sitemap-index.ts at ${sitemapIndexPath}.bak`);
    
    // Write the updated content
    fs.writeFileSync(sitemapIndexPath, updatedSitemapIndexContent);
    console.log(`Updated sitemap-index.ts with new cityServiceSitemapCount = ${optimalFileCount}`);
    
    // Remove unnecessary sitemap files
    for (let i = optimalFileCount + 1; i <= cityServiceSitemapCount; i++) {
      const fileToRemove = path.join(appDir, `sitemap-city-services-${i}.ts`);
      if (fs.existsSync(fileToRemove)) {
        // Create backup
        fs.writeFileSync(`${fileToRemove}.bak`, fs.readFileSync(fileToRemove));
        console.log(`Created backup of ${fileToRemove} at ${fileToRemove}.bak`);
        
        // Remove file
        fs.unlinkSync(fileToRemove);
        console.log(`Removed unnecessary sitemap file: ${fileToRemove}`);
      }
    }
    
    // Update the remaining sitemap files to cover more URLs
    for (let i = 1; i <= optimalFileCount; i++) {
      const fileToUpdate = path.join(appDir, `sitemap-city-services-${i}.ts`);
      if (fs.existsSync(fileToUpdate)) {
        let content = fs.readFileSync(fileToUpdate, 'utf8');
        
        // Update the file index information
        content = content.replace(
          /part \d+ of \d+/,
          `part ${i} of ${optimalFileCount}`
        );
        
        // Update the index calculation
        content = content.replace(
          /const combinationsPerFile = Math\.ceil\(totalCombinations \/ \d+\);/,
          `const combinationsPerFile = Math.ceil(totalCombinations / ${optimalFileCount});`
        );
        
        // Create backup
        fs.writeFileSync(`${fileToUpdate}.bak`, fs.readFileSync(fileToUpdate));
        
        // Write updated content
        fs.writeFileSync(fileToUpdate, content);
        console.log(`Updated ${fileToUpdate} to cover more URLs`);
      }
    }
    
    console.log('\nSitemap optimization complete!');
    console.log(`Reduced sitemap files from ${cityServiceSitemapCount} to ${optimalFileCount}`);
    console.log('Backups of all modified files have been created with .bak extension');
  } else {
    console.log('\nThe current number of sitemap files is already optimal or below the recommended count.');
    console.log('No changes were made to the sitemap structure.');
  }
}

// Main function
async function main() {
  try {
    await optimizeSitemaps();
  } catch (error) {
    console.error('Error optimizing sitemap files:', error);
  }
}

// Run the main function
main();