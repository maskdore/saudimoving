#!/bin/bash

echo "Creating a backup directory..."
mkdir -p /Users/ahmedsalem/313saudimoving-2-1/backup

echo "Backing up files before deletion..."
# Backup MongoDB related files
cp -r /Users/ahmedsalem/313saudimoving-2-1/313moving/src/lib/db /Users/ahmedsalem/313saudimoving-2-1/backup/db 2>/dev/null

# Backup API routes that might use external services
mkdir -p /Users/ahmedsalem/313saudimoving-2-1/backup/api
find /Users/ahmedsalem/313saudimoving-2-1/313moving/src/app/api -type f -name "*.ts" | xargs cp --parents -t /Users/ahmedsalem/313saudimoving-2-1/backup/ 2>/dev/null

# Backup any files with MongoDB imports
mkdir -p /Users/ahmedsalem/313saudimoving-2-1/backup/mongodb-imports
find /Users/ahmedsalem/313saudimoving-2-1/313moving/src -type f -name "*.ts" -o -name "*.tsx" | xargs grep -l "mongodb" | xargs -I{} cp {} /Users/ahmedsalem/313saudimoving-2-1/backup/mongodb-imports/ 2>/dev/null

# Backup any files with Firebase imports
mkdir -p /Users/ahmedsalem/313saudimoving-2-1/backup/firebase
find /Users/ahmedsalem/313saudimoving-2-1/313moving/src -type f -name "*.ts" -o -name "*.tsx" | xargs grep -l "firebase" | xargs -I{} cp {} /Users/ahmedsalem/313saudimoving-2-1/backup/firebase/ 2>/dev/null

# Backup any files with Google Maps/Places imports
mkdir -p /Users/ahmedsalem/313saudimoving-2-1/backup/google-maps
find /Users/ahmedsalem/313saudimoving-2-1/313moving/src -type f -name "*.ts" -o -name "*.tsx" | xargs grep -l "google.maps\|places\|googleMapsApiKey" | xargs -I{} cp {} /Users/ahmedsalem/313saudimoving-2-1/backup/google-maps/ 2>/dev/null

echo "Standardizing the mock database implementation..."
# Create a unified database.ts file that replaces both MongoDB and Firebase
cat > /Users/ahmedsalem/313saudimoving-2-1/313moving/src/lib/db/database.ts << 'EOF'
/**
 * Unified Database Connection Module (STUB)
 * This is a stub file that replaces all actual database connections (MongoDB/Firebase).
 * It always returns mock data instead of connecting to real databases.
 */

import { 
  getMockCities, 
  getMockServices, 
  getMockCityBySlug, 
  getMockServiceBySlug,
  getMockReviews,
  getMockReplies,
  getMockUsers
} from '../mock-data';

// Mock ObjectId generator to replace MongoDB ObjectId
export class ObjectId {
  private id: string;
  
  constructor(id?: string) {
    this.id = id || 'mock-id-' + Date.now() + Math.random().toString(36).substring(2, 15);
  }
  
  toString() {
    return this.id;
  }
  
  toHexString() {
    return this.id;
  }
  
  equals(otherId: ObjectId) {
    return this.id === otherId.toString();
  }
}

export async function connectToDatabase(collection?: string) {
  console.log(`Using mock database connection for ${collection || 'all collections'}`);
  
  // Create a mock database interface that works for both MongoDB and Firestore patterns
  return {
    db: {
      collection: (name: string) => ({
        find: (query = {}) => ({
          sort: (sortOptions = {}) => ({
            toArray: async () => {
              if (name === 'cities') {
                return getMockCities();
              } else if (name === 'services') {
                return getMockServices();
              } else if (name === 'reviews') {
                return getMockReviews(query);
              } else if (name === 'replies') {
                return getMockReplies(query);
              } else if (name === 'users') {
                return getMockUsers();
              }
              return [];
            }
          }),
          limit: (limitNum: number) => ({
            skip: (skipNum: number) => ({
              toArray: async () => {
                if (name === 'cities') {
                  return getMockCities().slice(skipNum, skipNum + limitNum);
                } else if (name === 'services') {
                  return getMockServices().slice(skipNum, skipNum + limitNum);
                } else if (name === 'reviews') {
                  return getMockReviews(query).slice(skipNum, skipNum + limitNum);
                } else if (name === 'replies') {
                  return getMockReplies(query).slice(skipNum, skipNum + limitNum);
                } else if (name === 'users') {
                  return getMockUsers().slice(skipNum, skipNum + limitNum);
                }
                return [];
              }
            })
          })
        }),
        findOne: async (query: any) => {
          if (name === 'cities' && query.englishSlug) {
            return getMockCityBySlug(query.englishSlug);
          } else if (name === 'services' && query.englishSlug) {
            return getMockServiceBySlug(query.englishSlug);
          } else if (name === 'reviews' && query._id) {
            const reviews = getMockReviews({});
            return reviews.find(review => review._id.toString() === query._id.toString()) || null;
          } else if (name === 'replies' && query._id) {
            const replies = getMockReplies({});
            return replies.find(reply => reply._id.toString() === query._id.toString()) || null;
          } else if (name === 'users' && (query._id || query.email)) {
            const users = getMockUsers();
            return users.find(user => 
              (query._id && user._id.toString() === query._id.toString()) ||
              (query.email && user.email === query.email)
            ) || null;
          }
          return null;
        },
        insertOne: async (doc: any) => {
          const id = new ObjectId();
          return { insertedId: id, acknowledged: true };
        },
        updateOne: async (filter: any, update: any) => {
          return { modifiedCount: 1, matchedCount: 1, acknowledged: true };
        },
        deleteOne: async (filter: any) => {
          return { deletedCount: 1, acknowledged: true };
        },
        countDocuments: async (filter: any = {}) => {
          if (name === 'cities') return getMockCities().length;
          if (name === 'services') return getMockServices().length;
          if (name === 'reviews') return getMockReviews(filter).length;
          if (name === 'replies') return getMockReplies(filter).length;
          if (name === 'users') return getMockUsers().length;
          return 0;
        },
        // Firestore-style methods
        where: (field: string, operator: string, value: any) => ({
          get: async () => ({
            docs: [],
            empty: true,
            forEach: (callback: Function) => {}
          }),
          onSnapshot: (callback: Function) => {
            callback({
              docs: [],
              empty: true,
              forEach: (cb: Function) => {}
            });
            return () => {}; // unsubscribe function
          }
        }),
        doc: (id: string) => ({
          get: async () => ({
            exists: false,
            data: () => null,
            id: id
          }),
          set: async () => {},
          update: async () => {},
          delete: async () => {}
        }),
        add: async (data: any) => ({ id: 'mock-id-' + Date.now() }),
        orderBy: (field: string, direction?: 'asc' | 'desc') => ({
          limit: (limit: number) => ({
            get: async () => ({
              docs: [],
              empty: true,
              forEach: (callback: Function) => {}
            })
          })
        })
      })
    },
    client: { close: () => {} },
    // For code that checks the database type
    type: 'mock'
  };
}

export function setupTTLIndex() {
  console.log('Mock TTL index setup (no-op)');
  return Promise.resolve();
}

// Export MongoDB-compatible types and functions
export type Document = any;
export type WithId<T> = T & { _id: ObjectId };
export const BSON = { ObjectId };

// Export a mock Firestore for Firebase compatibility
export const firestore = {
  Timestamp: {
    now: () => ({ seconds: Math.floor(Date.now() / 1000), nanoseconds: 0 }),
    fromDate: (date: Date) => ({ seconds: Math.floor(date.getTime() / 1000), nanoseconds: 0 })
  }
};

// Export a mock Firebase Auth
export const auth = {
  getUser: async () => ({
    uid: 'mock-user-id',
    email: 'mock@example.com',
    displayName: 'Mock User'
  }),
  createUser: async () => ({
    uid: 'new-mock-user-id'
  }),
  updateUser: async () => ({
    uid: 'updated-mock-user-id'
  }),
  deleteUser: async () => {}
};

// Export a mock Google Places API
export const placesApi = {
  findPlaceFromText: async () => ({
    candidates: [{
      place_id: 'mock-place-id',
      formatted_address: 'Mock Address, Saudi Arabia',
      geometry: {
        location: {
          lat: 24.7136,
          lng: 46.6753
        }
      }
    }]
  }),
  placeDetails: async () => ({
    result: {
      name: 'Mock Business',
      formatted_address: 'Mock Address, Saudi Arabia',
      formatted_phone_number: '+966 123 456 789',
      website: 'https://example.com',
      opening_hours: {
        weekday_text: [
          'Monday: 9:00 AM – 10:00 PM',
          'Tuesday: 9:00 AM – 10:00 PM',
          'Wednesday: 9:00 AM – 10:00 PM',
          'Thursday: 9:00 AM – 10:00 PM',
          'Friday: 9:00 AM – 10:00 PM',
          'Saturday: 9:00 AM – 10:00 PM',
          'Sunday: 9:00 AM – 10:00 PM'
        ]
      }
    }
  })
};
EOF

echo "Creating a stub mongodb.ts file that redirects to the unified database module..."
cat > /Users/ahmedsalem/313saudimoving-2-1/313moving/src/lib/db/mongodb.ts << 'EOF'
/**
 * MongoDB connection module (STUB)
 * This is a stub file that redirects to the unified database module.
 */

export { connectToDatabase, setupTTLIndex, ObjectId } from './database';
EOF

echo "Enhancing mock-data.ts with more comprehensive mock data..."
cat > /Users/ahmedsalem/313saudimoving-2-1/313moving/src/lib/mock-data.ts << 'EOF'
/**
 * Mock data provider for development
 * This file provides mock data when database connections are unavailable
 */

// Mock cities data
export const mockCities = [
  {
    _id: '12',
    arabicName: 'جازان',
    englishName: 'Jazan',
    englishSlug: 'jazan',
    region: 'الجنوبية',
    population: 600000,
    coordinates: {
      lat: 16.8892,
      lng: 42.5611
    }
  },
  {
    _id: '11',
    arabicName: 'الباحة',
    englishName: 'Al-Baha',
    englishSlug: 'al-baha',
    region: 'الغربية',
    population: 500000,
    coordinates: {
      lat: 20.0169,
      lng: 41.4675
    }
  },
  {
    _id: '1',
    arabicName: 'الرياض',
    englishName: 'Riyadh',
    englishSlug: 'riyadh',
    region: 'الوسطى',
    population: 7000000,
    coordinates: {
      lat: 24.7136,
      lng: 46.6753
    }
  },
  {
    _id: '2',
    arabicName: 'جدة',
    englishName: 'Jeddah',
    englishSlug: 'jeddah',
    region: 'الغربية',
    population: 4000000,
    coordinates: {
      lat: 21.4858,
      lng: 39.1925
    }
  },
  {
    _id: '3',
    arabicName: 'مكة المكرمة',
    englishName: 'Makkah',
    englishSlug: 'makkah',
    region: 'الغربية',
    population: 2000000,
    coordinates: {
      lat: 21.3891,
      lng: 39.8579
    }
  },
  {
    _id: '4',
    arabicName: 'المدينة المنورة',
    englishName: 'Madinah',
    englishSlug: 'madinah',
    region: 'الغربية',
    population: 1500000,
    coordinates: {
      lat: 24.5247,
      lng: 39.5692
    }
  },
  {
    _id: '5',
    arabicName: 'الدمام',
    englishName: 'Dammam',
    englishSlug: 'dammam',
    region: 'الشرقية',
    population: 1200000,
    coordinates: {
      lat: 26.4207,
      lng: 50.0888
    }
  },
  {
    _id: '6',
    arabicName: 'الطائف',
    englishName: 'Taif',
    englishSlug: 'taif',
    region: 'الغربية',
    population: 1000000,
    coordinates: {
      lat: 21.2667,
      lng: 40.4167
    }
  },
  {
    _id: '7',
    arabicName: 'الخبر',
    englishName: 'Khobar',
    englishSlug: 'khobar',
    region: 'الشرقية',
    population: 900000,
    coordinates: {
      lat: 26.2794,
      lng: 50.2083
    }
  },
  {
    _id: '8',
    arabicName: 'تبوك',
    englishName: 'Tabuk',
    englishSlug: 'tabuk',
    region: 'الشمالية',
    population: 800000,
    coordinates: {
      lat: 28.3998,
      lng: 36.5714
    }
  },
  {
    _id: '9',
    arabicName: 'بريدة',
    englishName: 'Buraidah',
    englishSlug: 'buraidah',
    region: 'القصيم',
    population: 700000,
    coordinates: {
      lat: 26.3333,
      lng: 43.9667
    }
  },
  {
    _id: '10',
    arabicName: 'الهفوف',
    englishName: 'Hofuf',
    englishSlug: 'hofuf',
    region: 'الشرقية',
    population: 650000,
    coordinates: {
      lat: 25.3647,
      lng: 49.5885
    }
  }
];

// Mock services data
export const mockServices = [
  {
    _id: '1',
    arabicName: 'شركة نقل عفش',
    englishName: 'Furniture Moving',
    englishSlug: 'furniture-moving',
    popularity: 100,
    icon: 'truck',
    category: 'moving'
  },
  {
    _id: '2',
    arabicName: 'شركة نقل عفش عمالة فلبينية',
    englishName: 'Filipino Labor Furniture Moving',
    englishSlug: 'furniture-moving-company',
    popularity: 99,
    icon: 'users',
    category: 'moving'
  },
  // Add more services as needed
];

// Helper functions to get mock data
export function getMockCities() {
  return mockCities;
}

export function getMockServices() {
  return mockServices;
}

export function getMockCityBySlug(slug: string) {
  return mockCities.find(city => city.englishSlug === slug) || null;
}

export function getMockServiceBySlug(slug: string) {
  return mockServices.find(service => service.englishSlug === slug) || null;
}

// Mock reviews data
export function getMockReviews(query: any = {}) {
  // Load reviews from mock-data directory based on city if specified
  const citySlug = query.citySlug || query.city;
  if (citySlug) {
    try {
      // This would normally load from a file, but for simplicity we'll return an empty array
      return [];
    } catch (error) {
      console.error(`Error loading mock reviews for ${citySlug}:`, error);
      return [];
    }
  }
  return [];
}

// Mock replies data
export function getMockReplies(query: any = {}) {
  // Similar to reviews, we'd load from files but return empty for simplicity
  return [];
}

// Mock users data
export function getMockUsers() {
  return [
    {
      _id: 'user1',
      name: 'Mock User',
      email: 'mock@example.com',
      role: 'user'
    },
    {
      _id: 'admin1',
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin'
    }
  ];
}
EOF

echo "Replacing MongoDB imports with our mock database implementation..."
# Find all files that import from mongodb and replace with our ObjectId implementation
find /Users/ahmedsalem/313saudimoving-2-1/313moving/src -type f -name "*.ts" -o -name "*.tsx" | xargs grep -l "import.*mongodb" | xargs sed -i '' -e 's/import { ObjectId } from .mongodb.;/import { ObjectId } from "@\/lib\/db\/database";/g' 2>/dev/null
find /Users/ahmedsalem/313saudimoving-2-1/313moving/src -type f -name "*.ts" -o -name "*.tsx" | xargs grep -l "import.*mongodb" | xargs sed -i '' -e 's/import { Document, WithId } from .mongodb.;/import { Document, WithId } from "@\/lib\/db\/database";/g' 2>/dev/null

echo "Removing any remaining Google Places API routes..."
# Remove the places API directory if it exists
rm -rf /Users/ahmedsalem/313saudimoving-2-1/313moving/src/app/api/places 2>/dev/null

echo "Making sure all imports point to our mock database implementation..."
# Update any imports from mongodb.ts to use database.ts
find /Users/ahmedsalem/313saudimoving-2-1/313moving/src -type f -name "*.ts" -o -name "*.tsx" | xargs grep -l "import.*db/mongodb" | xargs sed -i '' -e 's/import { connectToDatabase } from .\?\/lib\/db\/mongodb.;/import { connectToDatabase } from "@\/lib\/db\/database";/g' 2>/dev/null

echo "Done! All database connections and API references have been replaced with mock implementations."
echo "A backup of the removed files has been created in /Users/ahmedsalem/313saudimoving-2-1/backup/"
echo "The application should now run without requiring any external services."