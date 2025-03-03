import { NextResponse } from 'next/server';
import { fetchCompaniesData, randomizeCompaniesByCity } from '@/lib/google-sheets';

// Set cache control for revalidation (15 minutes)
export const revalidate = 900;

// Helper function to normalize city name for query parameter
function normalizeCityParam(cityName: string | null): string | null {
  if (!cityName) return null;
  return cityName.toLowerCase().trim();
}

export async function GET(request: Request) {
  try {
    // Get data from Google Sheets (or mock data if enabled)
    const data = await fetchCompaniesData();
    
    // Get city parameter from query string
    const { searchParams } = new URL(request.url);
    const cityParam = normalizeCityParam(searchParams.get('city'));
    
    // Randomize companies for each city
    const randomizedCompaniesByCity = randomizeCompaniesByCity(data.companiesByCity);
    
    // Replace the original data with randomized data
    const result = {
      ...data,
      companiesByCity: randomizedCompaniesByCity
    };
    
    // Debug log of available cities
    console.log('Available cities:', Object.keys(result.companiesByCity).join(', '));
    
    // If city is provided, return only data for that city
    if (cityParam) {
      // Find the matching city key (case insensitive)
      const cityKey = Object.keys(result.companiesByCity).find(
        key => key.toLowerCase() === cityParam
      );
      
      console.log(`City parameter: ${cityParam}, Matched city key: ${cityKey || 'not found'}`);
      
      if (cityKey) {
        const cityData = result.companiesByCity[cityKey] || [];
        const cityStat = result.statistics[cityKey] || {};
        
        // Debug log of city data
        console.log(`Returning ${cityData.length} companies for ${cityKey}`);
        
        return NextResponse.json({
          city: cityKey,
          companies: cityData,
          statistics: cityStat
        });
      } else {
        // City not found, return empty data
        console.log(`City not found: ${cityParam}. Available cities: ${Object.keys(result.companiesByCity).join(', ')}`);
        
        // Check if we can find a partial match instead
        const possibleMatches = Object.keys(result.companiesByCity).filter(
          key => key.toLowerCase().includes(cityParam) || cityParam.includes(key.toLowerCase())
        );
        
        if (possibleMatches.length > 0) {
          const bestMatch = possibleMatches[0];
          console.log(`Using partial match: ${bestMatch} for ${cityParam}`);
          
          return NextResponse.json({
            city: bestMatch,
            companies: result.companiesByCity[bestMatch] || [],
            statistics: result.statistics[bestMatch] || {}
          });
        }
        
        return NextResponse.json({
          city: cityParam,
          companies: [],
          statistics: {}
        });
      }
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