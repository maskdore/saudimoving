import { NextResponse } from 'next/server';
import { fetchCompaniesData, randomizeCompaniesByCity } from '@/lib/google-sheets';

// Set cache control for revalidation (15 minutes)
export const revalidate = 900;

export async function GET(request: Request) {
  try {
    // Get data from Google Sheets
    const data = await fetchCompaniesData();
    
    // Get city parameter from query string
    const { searchParams } = new URL(request.url);
    const city = searchParams.get('city');
    
    // Randomize companies for each city
    const randomizedCompaniesByCity = randomizeCompaniesByCity(data.companiesByCity);
    
    // Replace the original data with randomized data
    const result = {
      ...data,
      companiesByCity: randomizedCompaniesByCity
    };
    
    // If city is provided, return only data for that city
    if (city) {
      const cityData = result.companiesByCity[city] || [];
      const cityStat = result.statistics[city] || {};
      
      return NextResponse.json({
        city,
        companies: cityData,
        statistics: cityStat
      });
    }
    
    return NextResponse.json(result);
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch moving companies data' },
      { status: 500 }
    );
  }
} 