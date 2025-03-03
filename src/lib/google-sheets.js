import { google } from 'googleapis';

// Google Sheets configuration
const SHEET_ID = '1lsBxjPJ79TTgkUdvNEmagpFNLGFsu3NiEV1faa9N7H0';
const RANGE = 'Companies!A2:J'; // Assuming data starts at row 2 with headers in row 1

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
    const sheets = await getGoogleSheetsClient();
    
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SHEET_ID,
      range: RANGE,
    });

    const rows = response.data.values;
    
    if (!rows || rows.length === 0) {
      return { cities: [], companiesByCity: {}, statistics: {} };
    }

    // Process rows into structured data
    return processCompanyData(rows);
  } catch (error) {
    console.error('Error fetching data from Google Sheets:', error);
    throw error;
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
      cityName = '',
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
    if (!cityName.trim() || !companyName.trim()) return;
    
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
    
    // Add city to set of cities
    cities.add(cityName);
    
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