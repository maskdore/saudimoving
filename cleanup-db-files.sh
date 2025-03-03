#!/bin/bash

echo "Creating a backup directory..."
mkdir -p /Users/ahmedsalem/313saudimoving-2-1/backup

echo "Backing up files before deletion..."
# Backup MongoDB related files
cp -r /Users/ahmedsalem/313saudimoving-2-1/313moving/src/lib/db /Users/ahmedsalem/313saudimoving-2-1/backup/db 2>/dev/null

# Backup Google Places API related files
mkdir -p /Users/ahmedsalem/313saudimoving-2-1/backup/places
cp /Users/ahmedsalem/313saudimoving-2-1/313moving/src/app/api/places/route.ts /Users/ahmedsalem/313saudimoving-2-1/backup/places/ 2>/dev/null

# Backup Firebase related files
mkdir -p /Users/ahmedsalem/313saudimoving-2-1/backup/firebase
find /Users/ahmedsalem/313saudimoving-2-1/313moving/src -type f -name "*.ts" -o -name "*.tsx" | xargs grep -l "firebase-admin" | xargs -I{} cp {} /Users/ahmedsalem/313saudimoving-2-1/backup/firebase/ 2>/dev/null

echo "Removing MongoDB related files..."
# Remove MongoDB directory
rm -rf /Users/ahmedsalem/313saudimoving-2-1/313moving/src/lib/db 2>/dev/null

echo "Removing Google Places API related files..."
# Remove Google Places API files
rm -f /Users/ahmedsalem/313saudimoving-2-1/313moving/src/app/api/places/route.ts 2>/dev/null

echo "Removing Firebase related files..."
# Find and replace Firebase imports with empty stubs
find /Users/ahmedsalem/313saudimoving-2-1/313moving/src -type f -name "*.ts" -o -name "*.tsx" | xargs grep -l "firebase-admin" | xargs sed -i '' -e 's/import.*firebase-admin.*/\/\/ Firebase imports removed/g' 2>/dev/null

echo "Creating empty MongoDB module to prevent import errors..."
# Create directory if it doesn't exist
mkdir -p /Users/ahmedsalem/313saudimoving-2-1/313moving/src/lib/db

# Create a stub mongodb.ts file that only uses mock data
cat > /Users/ahmedsalem/313saudimoving-2-1/313moving/src/lib/db/mongodb.ts << 'EOF'
/**
 * MongoDB connection module (STUB)
 * This is a stub file that replaces the actual MongoDB connection.
 * It always returns mock data instead of connecting to a real database.
 */

import { getMockCities, getMockServices } from '../mock-data';

export async function connectToDatabase() {
  console.log('Using mock database connection');
  return {
    db: {
      collection: (name: string) => ({
        find: () => ({
          sort: () => ({
            toArray: async () => {
              if (name === 'cities') {
                return getMockCities();
              } else if (name === 'services') {
                return getMockServices();
              }
              return [];
            }
          })
        })
      })
    },
    client: { close: () => {} }
  };
}

export function setupTTLIndex() {
  console.log('Mock TTL index setup (no-op)');
  return Promise.resolve();
}
EOF

echo "Done! MongoDB, Firebase, and Google Maps/Places files have been removed."
echo "A backup of the removed files has been created in /Users/ahmedsalem/313saudimoving-2-1/backup/"
echo "A stub MongoDB module has been created to prevent import errors."