import { NextRequest, NextResponse } from 'next/server';
import { importAllData, importCities, importServices } from '@/lib/data-import';
import { setupTTLIndex } from '@/lib/db/mongodb';

// Instead of using dynamic = 'force-dynamic', we'll use generateStaticParams
// to make this route compatible with output: 'export'
export async function generateStaticParams() {
  // Generate static params for the possible types
  return [
    { type: 'cities' },
    { type: 'services' },
    { type: null } // Default case
  ];
}

export async function GET(request: NextRequest) {
  try {
    // Default value for static generation
    let type = null;
    
    try {
      // This will throw an error during static generation
      const searchParams = request.nextUrl.searchParams;
      type = searchParams.get('type');
    } catch (paramError) {
      console.log('Using default parameters for static generation');
      // Continue with default value during static generation
    }
    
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
