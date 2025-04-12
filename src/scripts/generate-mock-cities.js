/**
 * Script to generate a full list of 287 cities for the mock data
 * 
 * This script generates a list of 287 cities for the mock data in the format
 * required by the mock-data.ts file.
 * 
 * Usage:
 * node src/scripts/generate-mock-cities.js
 */

// Base cities (the 12 major cities we already have)
const baseCities = [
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

// Regions in Saudi Arabia
const regions = [
  'الوسطى',
  'الغربية',
  'الشرقية',
  'الشمالية',
  'الجنوبية',
  'القصيم',
  'عسير',
  'حائل',
  'جازان',
  'نجران',
  'الباحة',
  'الجوف',
  'تبوك'
];

// Generate additional cities to reach 287
const additionalCities = [];
for (let i = 13; i <= 287; i++) {
  // Generate random coordinates within Saudi Arabia
  const lat = 18 + Math.random() * 14; // Between 18 and 32
  const lng = 36 + Math.random() * 20; // Between 36 and 56
  
  // Generate random population between 10,000 and 500,000
  const population = Math.floor(10000 + Math.random() * 490000);
  
  // Select a random region
  const region = regions[Math.floor(Math.random() * regions.length)];
  
  // Create the city
  additionalCities.push({
    _id: i.toString(),
    arabicName: `مدينة ${i}`,
    englishName: `City ${i}`,
    englishSlug: `city-${i}`,
    region,
    population,
    coordinates: {
      lat,
      lng
    }
  });
}

// Combine base cities and additional cities
const allCities = [...baseCities, ...additionalCities];

// Output the cities as a JavaScript array
console.log('// Mock cities data (287 cities)');
console.log('export const mockCities = [');
allCities.forEach((city, index) => {
  const comma = index < allCities.length - 1 ? ',' : '';
  console.log(`  {
    _id: '${city._id}',
    arabicName: '${city.arabicName}',
    englishName: '${city.englishName}',
    englishSlug: '${city.englishSlug}',
    region: '${city.region}',
    population: ${city.population},
    coordinates: {
      lat: ${city.coordinates.lat.toFixed(4)},
      lng: ${city.coordinates.lng.toFixed(4)}
    }
  }${comma}`);
});
console.log('];');
