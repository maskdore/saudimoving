#!/bin/bash

# Script to remove unused MongoDB, Firebase, and Google Places API-related files

echo "Cleaning up unused files and directories..."

# Remove MongoDB connection files
rm -f src/lib/db/mongodb.ts
echo "Removed MongoDB connection files"

# Keep the modified database.ts as it contains the mock data functionality
echo "Kept database.ts with mock functionality"

# Run npm install to update dependencies after removal
echo "Running npm install to update dependencies..."
npm install

echo "Cleanup complete!"
