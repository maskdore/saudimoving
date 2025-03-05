/**
 * Script to update the places API with scraped company data
 * 
 * This script reads the scraped company data from the JSON file and updates
 * the places API to include the scraped companies.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get current file directory with ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const SCRAPED_DATA_FILE = path.join(__dirname, '../data/scraped-companies.json');
const API_FILE = path.join(__dirname, '../app/api/places/route.ts');

/**
 * Main function to update the places API
 */
async function updatePlacesApi() {
  try {
    console.log('Starting to update places API...');
    
    // Check if scraped data file exists
    if (!fs.existsSync(SCRAPED_DATA_FILE)) {
      console.error(`Scraped data file not found: ${SCRAPED_DATA_FILE}`);
      process.exit(1);
    }
    
    // Read scraped data
    const scrapedData = JSON.parse(fs.readFileSync(SCRAPED_DATA_FILE, 'utf8'));
    console.log(`Read ${scrapedData.length} companies from scraped data file`);
    
    // Check if API file exists
    if (!fs.existsSync(API_FILE)) {
      console.error(`API file not found: ${API_FILE}`);
      process.exit(1);
    }
    
    // Read API file
    const apiFileContent = fs.readFileSync(API_FILE, 'utf8');
    
    // Process scraped data to ensure we have a good distribution of companies
    const uniqueCompanies = new Map();
    
    // Group companies by city
    const companiesByCity = {};
    for (const company of scrapedData) {
      if (!companiesByCity[company.cityName]) {
        companiesByCity[company.cityName] = [];
      }
      companiesByCity[company.cityName].push(company);
    }
    
    // For each city, prioritize featured companies and take up to 10 companies total
    for (const cityName in companiesByCity) {
      const cityCompanies = companiesByCity[cityName];
      
      // First, separate featured and non-featured companies
      const featuredCompanies = cityCompanies.filter(company => company.featured);
      const regularCompanies = cityCompanies.filter(company => !company.featured);
      
      // Sort both lists by rating (highest first)
      featuredCompanies.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      regularCompanies.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      
      // Take all featured companies and fill the rest with regular companies up to 10 total
      const selectedCompanies = [...featuredCompanies];
      
      // If we have less than 10 companies after adding featured ones, add some regular ones
      if (selectedCompanies.length < 10) {
        selectedCompanies.push(...regularCompanies.slice(0, 10 - selectedCompanies.length));
      }
      
      // Add to unique companies map
      for (const company of selectedCompanies) {
        const key = `${company.place_id}-${company.cityName}`;
        uniqueCompanies.set(key, company);
      }
    }
    
    // Convert to array
    const uniqueCompaniesArray = Array.from(uniqueCompanies.values());
    console.log(`Processing ${uniqueCompaniesArray.length} unique companies...`);
    
    // Convert scraped data to mock places data format
    const mockPlacesData = uniqueCompaniesArray.map((company, index) => {
      // Use custom description if available, otherwise generate one
      const description = company.custom_description || 
        `شركة نقل عفش في ${company.cityArabicName} تقدم خدمات ${company.services.join('، ')}`;
      
      return {
        _id: `scraped-company-${index}`,
        name: company.name,
        description: description,
        address: company.address,
        phone: company.phone,
        website: company.website,
        rating: company.rating,
        review_count: company.reviews,
        services: company.serviceTypes,
        photos: company.photos,
        hours: company.opening_hours ? {
          monday: { open: '08:00', close: '20:00' },
          tuesday: { open: '08:00', close: '20:00' },
          wednesday: { open: '08:00', close: '20:00' },
          thursday: { open: '08:00', close: '20:00' },
          friday: { open: '13:00', close: '20:00' },
          saturday: { open: '08:00', close: '20:00' },
          sunday: { open: '08:00', close: '20:00' }
        } : null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        // Add additional fields for the API
        place_id: company.place_id,
        vicinity: company.address,
        formatted_phone_number: company.phone,
        user_ratings_total: company.reviews,
        types: company.types,
        opening_hours: company.opening_hours,
        // Add city information
        city: company.city,
        cityName: company.cityName,
        cityArabicName: company.cityArabicName
      };
    });
    
    // Log statistics
    const cityCounts = {};
    for (const company of mockPlacesData) {
      if (!cityCounts[company.cityName]) {
        cityCounts[company.cityName] = 0;
      }
      cityCounts[company.cityName]++;
    }
    console.log('Companies per city in API:', cityCounts);
    
    const serviceCounts = {};
    for (const company of mockPlacesData) {
      if (company.services) {
        for (const service of company.services) {
          if (!serviceCounts[service]) {
            serviceCounts[service] = 0;
          }
          serviceCounts[service]++;
        }
      }
    }
    console.log('Companies per service in API:', serviceCounts);
    
    // Create updated API file content
    const updatedApiFileContent = apiFileContent.replace(
      /const mockPlacesData = \[([\s\S]*?)\];/,
      `const mockPlacesData = ${JSON.stringify(mockPlacesData, null, 2)};`
    );
    
    // Write updated API file
    fs.writeFileSync(API_FILE, updatedApiFileContent);
    console.log(`Updated places API with ${mockPlacesData.length} companies`);
  } catch (error) {
    console.error('Error updating places API:', error);
  }
}

// Run the updater
updatePlacesApi();
