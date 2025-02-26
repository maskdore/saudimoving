import { NextRequest, NextResponse } from 'next/server';
import { importAllData, importCities, importServices } from '@/lib/data-import';
import { setupTTLIndex } from '@/lib/db/mongodb';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const type = searchParams.get('type');
    
    let result;
    
    if (type === 'cities') {
      result = await importCities();
    } else if (type === 'services') {
      result = await importServices();
    } else {
      // Import all data by default
      result = await importAllData();
      
      // Set up TTL index for Google Places API cache
      await setupTTLIndex();
    }
    
    return NextResponse.json(result);
  } catch (error) {
    console.error('Error importing data:', error);
    return NextResponse.json(
      { error: 'Failed to import data' },
      { status: 500 }
    );
  }
}
