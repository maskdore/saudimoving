/**
 * Test script to verify Google Sheets API integration
 * 
 * Usage:
 * 1. Make sure you have set up credentials in .env.local
 * 2. Run with: node scripts/test-google-sheets.js
 */

// Load environment variables
require('dotenv').config({ path: '.env.local' });

const { google } = require('googleapis');

// Constants
const SHEET_ID = process.env.GOOGLE_SHEET_ID || '1lsBxjPJ79TTgkUdvNEmagpFNLGFsu3NiEV1faa9N7H0';
const RANGE = 'Companies!A1:J';

// Parse rating-reviews format
function parseRatingReviews(ratingReviewsString) {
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

// Initialize the Sheets API
async function initializeSheetsAPI() {
  try {
    // Check for credentials
    if (!process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
      console.error('\x1b[31mError: Missing Google API credentials in .env.local file\x1b[0m');
      console.log('Make sure you have added GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_PRIVATE_KEY to .env.local');
      process.exit(1);
    }

    // Create auth client
    const auth = new google.auth.JWT(
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      null,
      process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      ['https://www.googleapis.com/auth/spreadsheets.readonly']
    );

    // Create sheets client
    return google.sheets({ version: 'v4', auth });
  } catch (error) {
    console.error('\x1b[31mError initializing Google Sheets client:\x1b[0m', error);
    process.exit(1);
  }
}

// Test connection to Google Sheets
async function testSheetsConnection() {
  console.log('\x1b[36m=== Testing Google Sheets API Connection ===\x1b[0m');
  console.log(`Sheet ID: ${SHEET_ID}`);
  console.log(`Range: ${RANGE}`);
  console.log('Connecting...');

  try {
    // Initialize sheets client
    const sheets = await initializeSheetsAPI();
    
    // Test API connection by getting sheet metadata
    const sheetInfo = await sheets.spreadsheets.get({
      spreadsheetId: SHEET_ID
    });
    
    console.log('\x1b[32m✓ Successfully connected to Google Sheets!\x1b[0m');
    console.log(`Spreadsheet title: ${sheetInfo.data.properties.title}`);
    
    // Fetch actual data
    console.log('\nFetching sample data...');
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SHEET_ID,
      range: RANGE,
    });
    
    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      console.log('\x1b[33mNo data found in the specified range.\x1b[0m');
      return;
    }
    
    // Print headers
    console.log('\nHeaders:');
    console.log(rows[0].join(' | '));
    
    // Print sample rows
    const sampleSize = Math.min(rows.length - 1, 3);
    console.log(`\nSample data (${sampleSize} rows):`);
    
    for (let i = 1; i <= sampleSize; i++) {
      const row = rows[i] || [];
      console.log(row.join(' | '));
      
      // If there's a rating column (assuming it's the 6th column), parse it
      if (row[5]) {
        const ratingInfo = parseRatingReviews(row[5]);
        console.log(`  Parsed rating: ${ratingInfo.rating}, Reviews: ${ratingInfo.reviewCount}`);
      }
    }
    
    console.log(`\nTotal rows: ${rows.length - 1}`);
    
    // Get unique cities
    const citySet = new Set();
    for (let i = 1; i < rows.length; i++) {
      if (rows[i][0]) {
        citySet.add(rows[i][0]);
      }
    }
    
    console.log(`\nCities found (${citySet.size}): ${Array.from(citySet).join(', ')}`);
    
    console.log('\n\x1b[32m✓ Test completed successfully!\x1b[0m');
    
  } catch (error) {
    console.error('\x1b[31mError accessing Google Sheets:\x1b[0m', error);
    
    if (error.code === 404) {
      console.log('\nPossible causes:');
      console.log('1. The spreadsheet ID is incorrect');
      console.log('2. Your service account doesn\'t have access to the spreadsheet');
      console.log('\nMake sure to share the spreadsheet with your service account email.');
    } else if (error.code === 403) {
      console.log('\nPermission denied. Make sure:');
      console.log('1. The service account has correct access permissions');
      console.log('2. The Google Sheets API is enabled in your Google Cloud project');
    } else if (error.code === 401) {
      console.log('\nAuthentication failed. Check your credentials:');
      console.log('1. Verify that GOOGLE_SERVICE_ACCOUNT_EMAIL is correct');
      console.log('2. Verify that GOOGLE_PRIVATE_KEY is correct and properly formatted');
    }
  }
}

// Run the test
testSheetsConnection(); 