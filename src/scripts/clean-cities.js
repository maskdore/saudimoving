/**
 * Script to clean up extra cities in the database
 * This script will delete all cities that are not in the CSV file
 */

const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const { MongoClient } = require('mongodb');

// MongoDB connection string
const uri = 'mongodb+srv://admin:admin@cluster0.24rk8.mongodb.net/saudimoving?retryWrites=true&w=majority';

// Path to the CSV file
const csvFilePath = path.join(__dirname, '../data/saudi_Cities.csv');

async function main() {
  // Connect to MongoDB
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db('saudimoving');
    
    const citiesCollection = db.collection('cities');
    
    // Get all cities from the database
    const dbCities = await citiesCollection.find({}).toArray();
    console.log(`Found ${dbCities.length} cities in the database`);
    
    // Read cities from CSV file
    const csvCities = [];
    await new Promise((resolve, reject) => {
      fs.createReadStream(csvFilePath)
        .pipe(csv())
        .on('data', (data) => {
          csvCities.push(data.english_slug);
        })
        .on('end', resolve)
        .on('error', reject);
    });
    
    console.log(`Found ${csvCities.length} cities in the CSV file`);
    
    // Find cities to delete (those not in the CSV file)
    const citiesToDelete = dbCities.filter(city => !csvCities.includes(city.englishSlug));
    console.log(`Found ${citiesToDelete.length} cities to delete`);
    
    if (citiesToDelete.length > 0) {
      // Delete cities
      const slugsToDelete = citiesToDelete.map(city => city.englishSlug);
      console.log('Cities to delete:', slugsToDelete);
      
      const deleteResult = await citiesCollection.deleteMany({
        englishSlug: { $in: slugsToDelete }
      });
      
      console.log(`Deleted ${deleteResult.deletedCount} cities`);
    } else {
      console.log('No cities to delete');
    }
    
    // Verify the remaining cities
    const remainingCities = await citiesCollection.find({}).toArray();
    console.log(`Remaining cities: ${remainingCities.length}`);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
    console.log('Disconnected from MongoDB');
  }
}

main().catch(console.error);
