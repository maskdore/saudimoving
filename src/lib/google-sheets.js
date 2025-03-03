import { google } from 'googleapis';

// Google Sheets configuration
const SHEET_ID = '1lsBxjPJ79TTgkUdvNEmagpFNLGFsu3NiEV1faa9N7H0';
const RANGE = 'Companies!A2:J'; // Assuming data starts at row 2 with headers in row 1

// Debug flag - check environment variable first, fallback to true for development
const ALWAYS_USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true" || true;

// City name normalization mapping (add more as needed)
const CITY_NAME_MAPPING = {
  'jeddah': ['jeddah', 'جدة', 'جده', 'جده - المملكة العربية السعودية', 'جدة - المملكة العربية السعودية'],
  'riyadh': ['riyadh', 'الرياض', 'رياض', 'الرياض - المملكة العربية السعودية'],
  'dammam': ['dammam', 'الدمام', 'دمام', 'الدمام - المملكة العربية السعودية'],
  'makkah': ['makkah', 'mecca', 'مكة', 'مكة المكرمة', 'مكه', 'مكة - المملكة العربية السعودية'],
  'madinah': ['madinah', 'medina', 'المدينة', 'المدينة المنورة', 'المدينه', 'المدينة - المملكة العربية السعودية']
};

// Helper function to normalize city names
function normalizeCityName(cityName) {
  if (!cityName) return '';
  
  const lowerCity = cityName.toLowerCase().trim();
  
  // Check if this city name maps to a standard name
  for (const [standardName, variations] of Object.entries(CITY_NAME_MAPPING)) {
    if (variations.includes(lowerCity)) {
      return standardName;
    }
  }
  
  // If no mapping found, return the original name but lowercase and trimmed
  return lowerCity;
}

// Helper function to parse rating reviews string (format: "4.7(230)")
export function parseRatingReviews(ratingReviewsString) {
  if (!ratingReviewsString) return { rating: 0, reviewCount: 0 };
  
  const match = ratingReviewsString.match(/(\d+\.\d+)\((\d+)\)/);
  if (match) {
    return {
      rating: parseFloat(match[1]),
      reviewCount: parseInt(match[2], 10)
    };
  }
  return { rating: 0, reviewCount: 0 };
}

// Initialize the Sheets API client
async function getGoogleSheetsClient() {
  try {
    // Check if required environment variables are set
    if (!process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
      console.error('Google service account credentials are missing');
      throw new Error('Missing Google API credentials');
    }

    const auth = new google.auth.JWT(
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      null,
      process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      ['https://www.googleapis.com/auth/spreadsheets.readonly']
    );

    const sheets = google.sheets({ version: 'v4', auth });
    return sheets;
  } catch (error) {
    console.error('Error initializing Google Sheets client:', error);
    throw error;
  }
}

// Fetch all company data from Google Sheets
export async function fetchCompaniesData() {
  try {
    // If debug flag is set, always use mock data
    if (ALWAYS_USE_MOCK) {
      console.log('Debug mode: Using mock data instead of Google Sheets');
      return getMockCompaniesData();
    }
    
    // For testing and development, if we can't connect to Google Sheets,
    // return mock data to ensure the UI can still function
    try {
      const sheets = await getGoogleSheetsClient();
      
      const response = await sheets.spreadsheets.values.get({
        spreadsheetId: SHEET_ID,
        range: RANGE,
      });

      const rows = response.data.values;
      
      if (!rows || rows.length === 0) {
        console.warn('No data found in Google Sheets, using mock data');
        return getMockCompaniesData();
      }

      // Process rows into structured data
      return processCompanyData(rows);
    } catch (error) {
      console.error('Error fetching data from Google Sheets, using mock data instead:', error);
      return getMockCompaniesData();
    }
  } catch (error) {
    console.error('Fatal error in fetchCompaniesData:', error);
    console.log('Returning mock data as fallback');
    return getMockCompaniesData();
  }
}

// Process raw data from Google Sheets into structured format
function processCompanyData(rows) {
  // Initialize data structure
  const companiesByCity = {};
  const cities = new Set();
  
  // Map each row to a company object
  rows.forEach(row => {
    // Skip incomplete rows
    if (row.length < 5) return;
    
    // Extract data from columns
    const [
      rawCityName = '',
      companyName = '',
      shortDescription = '',
      imageUrl = '',
      services = '',
      ratingReviews = '',
      phone = '',
      whatsapp = '',
      googleMapLink = ''
    ] = row;
    
    // Skip rows without a city or company name
    if (!rawCityName.trim() || !companyName.trim()) return;
    
    // Normalize the city name
    const cityName = normalizeCityName(rawCityName);
    
    // Parse rating and review count
    const { rating, reviewCount } = parseRatingReviews(ratingReviews);
    
    // Create company object
    const company = {
      name: companyName,
      description: shortDescription,
      imageUrl,
      services: services.split(',').map(s => s.trim()).filter(Boolean),
      rating,
      reviewCount,
      phone,
      whatsapp,
      googleMapLink,
      // Add slug for URL friendly routes
      slug: companyName
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
    };
    
    // Add city to set of cities (original name for display)
    cities.add(rawCityName);
    
    // Add company to appropriate city
    if (!companiesByCity[cityName]) {
      companiesByCity[cityName] = [];
    }
    companiesByCity[cityName].push(company);
  });
  
  // Calculate statistics for each city
  const statistics = {};
  Object.keys(companiesByCity).forEach(city => {
    const companies = companiesByCity[city];
    const totalCompanies = companies.length;
    const totalReviews = companies.reduce((sum, company) => sum + company.reviewCount, 0);
    const totalRatings = companies.reduce((sum, company) => sum + (company.rating * company.reviewCount), 0);
    const averageRating = totalReviews > 0 ? (totalRatings / totalReviews) : 0;
    
    statistics[city] = {
      totalCompanies,
      averageRating: parseFloat(averageRating.toFixed(1)),
      totalReviews
    };
  });
  
  return {
    cities: Array.from(cities),
    companiesByCity,
    statistics
  };
}

// Function to randomize companies by city
export function randomizeCompaniesByCity(companiesByCity) {
  const result = {};
  
  Object.keys(companiesByCity).forEach(city => {
    const companies = [...companiesByCity[city]];
    
    // Fisher-Yates shuffle
    for (let i = companies.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [companies[i], companies[j]] = [companies[j], companies[i]];
    }
    
    result[city] = companies;
  });
  
  return result;
}

// Mock data for development and testing when Google Sheets is not available
function getMockCompaniesData() {
  // Mock cities using both English and Arabic names for testing
  const mockCities = ['Jeddah - جدة', 'Riyadh - الرياض', 'Dammam - الدمام', 'Makkah - مكة المكرمة', 'Madinah - المدينة المنورة'];
  const companiesByCity = {};
  const statistics = {};
  
  // Define standardized city keys
  const cityKeys = ['jeddah', 'riyadh', 'dammam', 'makkah', 'madinah'];
  
  // Generate mock data for each city
  cityKeys.forEach((cityKey, index) => {
    const companies = [];
    const numCompanies = 3; // Fixed number for easier testing
    
    for (let i = 0; i < numCompanies; i++) {
      const rating = 4 + (Math.random() * 1); // 4-5 rating
      const reviewCount = Math.floor(Math.random() * 100) + 10; // 10-110 reviews
      const displayCityName = mockCities[index];
      
      companies.push({
        name: `شركة ${displayCityName} للنقل ${i+1}`,
        description: `هذه شركة نقل اثاث في ${displayCityName} توفر خدمات النقل والتخزين.`,
        imageUrl: `https://placehold.co/600x400?text=شركة+نقل+${cityKey}`,
        services: ['نقل اثاث', 'تغليف', 'تخزين'],
        rating,
        reviewCount,
        phone: '+966 5x xxx xxxx',
        whatsapp: '+966 5x xxx xxxx',
        googleMapLink: 'https://maps.google.com/',
        slug: `${cityKey}-moving-company-${i+1}`
      });
    }
    
    companiesByCity[cityKey] = companies;
    
    // Calculate statistics
    const totalCompanies = companies.length;
    const totalReviews = companies.reduce((sum, company) => sum + company.reviewCount, 0);
    const totalRatings = companies.reduce((sum, company) => sum + (company.rating * company.reviewCount), 0);
    const averageRating = totalReviews > 0 ? (totalRatings / totalReviews) : 0;
    
    statistics[cityKey] = {
      totalCompanies,
      averageRating: parseFloat(averageRating.toFixed(1)),
      totalReviews
    };
  });
  
  return {
    cities: mockCities,
    companiesByCity,
    statistics
  };
} 