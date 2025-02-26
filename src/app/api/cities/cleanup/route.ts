import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/mongodb';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

/**
 * DELETE handler to clean up extra cities in the database
 * This will delete all cities that are not in the CSV file
 */
export async function DELETE(req: NextRequest) {
  try {
    // Connect to MongoDB
    const { db } = await connectToDatabase();
    const citiesCollection = db.collection('cities');
    
    // Get all cities from the database
    const dbCities = await citiesCollection.find({}).toArray();
    
    // Read cities from CSV file
    const csvFilePath = path.join(process.cwd(), 'src/data/saudi_Cities.csv');
    const fileContent = fs.readFileSync(csvFilePath, 'utf-8');
    const records = parse(fileContent, {
      columns: true,
      skip_empty_lines: true
    });
    
    const csvCities = records.map((record: any) => record.english_slug);
    
    // Find cities to delete (those not in the CSV file)
    const citiesToDelete = dbCities.filter((city: any) => !csvCities.includes(city.englishSlug));
    
    if (citiesToDelete.length > 0) {
      // Delete cities
      const slugsToDelete = citiesToDelete.map((city: any) => city.englishSlug);
      
      const deleteResult = await citiesCollection.deleteMany({
        englishSlug: { $in: slugsToDelete }
      });
      
      return NextResponse.json({
        success: true,
        message: `Deleted ${deleteResult.deletedCount} cities`,
        deletedCities: slugsToDelete
      });
    } else {
      return NextResponse.json({
        success: true,
        message: 'No cities to delete'
      });
    }
  } catch (error) {
    console.error('Error cleaning up cities:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to clean up cities' },
      { status: 500 }
    );
  }
}
