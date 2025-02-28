#!/bin/bash

# Script to generate a sitemap report
# This script compiles and runs the TypeScript script to generate a sitemap report

# Set the working directory to the script's directory
cd "$(dirname "$0")"

# Install ts-node and typescript locally if not already installed
if ! [ -d "node_modules/ts-node" ]; then
    echo "ts-node is not installed locally. Installing..."
    npm install --save-dev ts-node typescript @types/node
fi

# Run the JavaScript script
echo "Generating sitemap report..."
node src/scripts/generate-sitemap-report.js

# Check if the report was generated successfully
if [ $? -eq 0 ]; then
    echo "Sitemap report generated successfully!"
    
    # Find the latest report file
    LATEST_REPORT=$(find reports -name "sitemap-report-*.json" -type f -printf "%T@ %p\n" | sort -n | tail -1 | cut -f2- -d" ")
    
    if [ -n "$LATEST_REPORT" ]; then
        echo "Latest report: $LATEST_REPORT"
        
        # Count the number of URLs in the report
        URL_COUNT=$(grep -o '"totalUrls":' "$LATEST_REPORT" | wc -l)
        
        echo "Total URLs in the sitemap: $URL_COUNT"
    else
        echo "No report file found."
    fi
else
    echo "Failed to generate sitemap report."
fi
