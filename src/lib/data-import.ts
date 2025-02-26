import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { connectToDatabase } from './db/mongodb';
import City from '../models/City';
import Service from '../models/Service';

interface CsvCity {
  arabic_name: string;
  english_slug: string;
}

interface CsvService {
  arabic_name: string;
  english_slug: string;
}

/**
 * Import cities from CSV file to MongoDB
 */
export async function importCities() {
  try {
    // Connect to the database
    const { db } = await connectToDatabase();
    
    // Read the CSV file
    const filePath = path.join(process.cwd(), 'src/data/saudi_Cities.csv');
    const fileContent = fs.readFileSync(filePath, 'utf8');
    
    // Parse the CSV
    const records = parse(fileContent, {
      columns: true,
      skip_empty_lines: true,
    }) as CsvCity[];
    
    console.log(`Found ${records.length} cities in CSV file`);
    
    // Insert cities into MongoDB
    const operations = records.map((city) => ({
      updateOne: {
        filter: { englishSlug: city.english_slug },
        update: {
          $set: {
            arabicName: city.arabic_name,
            englishSlug: city.english_slug,
            updatedAt: new Date(),
          },
          $setOnInsert: {
            createdAt: new Date(),
          },
        },
        upsert: true,
      },
    }));
    
    if (operations.length > 0) {
      const result = await db.collection('cities').bulkWrite(operations);
      console.log(`Imported ${result.upsertedCount} new cities, updated ${result.modifiedCount} existing cities`);
    }
    
    return { success: true, count: records.length };
  } catch (error) {
    console.error('Error importing cities:', error);
    return { success: false, error };
  }
}

/**
 * Import services from CSV file to MongoDB
 */
export async function importServices() {
  try {
    // Connect to the database
    const { db } = await connectToDatabase();
    
    // Read the CSV file
    const filePath = path.join(process.cwd(), 'src/data/keywords_movers.csv');
    const fileContent = fs.readFileSync(filePath, 'utf8');
    
    // Parse the CSV
    const records = parse(fileContent, {
      columns: true,
      skip_empty_lines: true,
    }) as CsvService[];
    
    console.log(`Found ${records.length} services in CSV file`);
    
    // Insert services into MongoDB
    const operations = records.map((service) => ({
      updateOne: {
        filter: { englishSlug: service.english_slug },
        update: {
          $set: {
            arabicName: service.arabic_name,
            englishSlug: service.english_slug,
            updatedAt: new Date(),
          },
          $setOnInsert: {
            createdAt: new Date(),
          },
        },
        upsert: true,
      },
    }));
    
    if (operations.length > 0) {
      const result = await db.collection('services').bulkWrite(operations);
      console.log(`Imported ${result.upsertedCount} new services, updated ${result.modifiedCount} existing services`);
    }
    
    return { success: true, count: records.length };
  } catch (error) {
    console.error('Error importing services:', error);
    return { success: false, error };
  }
}

/**
 * Import both cities and services
 */
export async function importAllData() {
  const citiesResult = await importCities();
  const servicesResult = await importServices();
  
  return {
    cities: citiesResult,
    services: servicesResult,
  };
}
