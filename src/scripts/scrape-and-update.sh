#!/bin/bash

# Script to scrape top 30 moving companies in Saudi Arabia and update the places API
# This script runs the scraper to get company data from Google Maps,
# updates the places API with the scraped data, and restarts the
# development server to apply the changes.

# Set the Google Maps API key
# Replace this with your actual API key from https://console.cloud.google.com/google/maps-apis/credentials
export GOOGLE_MAPS_API_KEY="YOUR_GOOGLE_MAPS_API_KEY"

# Check if API key is set
if [ "$GOOGLE_MAPS_API_KEY" = "YOUR_GOOGLE_MAPS_API_KEY" ]; then
  echo "⚠️  Warning: You are using the placeholder API key."
  echo "Please replace it with your actual Google Maps API key in this script."
  echo "You can get an API key from: https://console.cloud.google.com/google/maps-apis/credentials"
  echo ""
  echo "Press Enter to continue with the placeholder key (this will likely fail),"
  echo "or Ctrl+C to cancel and update the key."
  read -r
fi

# Create the data directory if it doesn't exist
mkdir -p src/data

# Run the scraper
echo "🔍 Running scraper to get top 30 moving companies from Google Maps..."
node --experimental-modules src/scripts/scrape-moving-companies.js

# Check if the scraper was successful
if [ $? -ne 0 ]; then
  echo "❌ Error: Scraper failed"
  exit 1
fi

# Update the places API
echo "🔄 Updating places API with scraped data..."
node --experimental-modules src/scripts/update-places-api.js

# Check if the update was successful
if [ $? -ne 0 ]; then
  echo "❌ Error: API update failed"
  exit 1
fi

echo "✅ Successfully scraped top 30 moving companies and updated the places API"
echo "🚀 Each city now has 3-10 companies from the top 30 list"
echo "🔄 Restart the development server to apply the changes"
