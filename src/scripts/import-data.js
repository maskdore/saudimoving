// This script imports data from CSV files to MongoDB
// Run with: node --loader ts-node/esm src/scripts/import-data.js

import { importAllData, importCities, importServices } from '../lib/data-import';
import { setupTTLIndex } from '../lib/db/mongodb';

async function main() {
  try {
    console.log('Starting data import...');
    
    // Import all data
    const result = await importAllData();
    
    console.log('Cities import result:', result.cities);
    console.log('Services import result:', result.services);
    
    // Set up TTL index for Google Places API cache
    await setupTTLIndex();
    
    console.log('Data import completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error importing data:', error);
    process.exit(1);
  }
}

main();
