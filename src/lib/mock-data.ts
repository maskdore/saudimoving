/**
 * Mock data provider for development
 * This file provides mock data when the MongoDB connection fails
 */

// Mock cities data
export const mockCities = [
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
  }
];

// Mock services data
export const mockServices = [
  {
    _id: '1',
    arabicName: 'شركة نقل عفش',
    englishName: 'Furniture Moving Company',
    englishSlug: 'furniture-moving-company',
    popularity: 100,
    icon: 'truck',
    category: 'moving'
  },
  {
    _id: '2',
    arabicName: 'نقل عفش مع الفك والتركيب',
    englishName: 'Furniture Moving with Disassembly and Assembly',
    englishSlug: 'furniture-moving-with-disassembly-assembly',
    popularity: 90,
    icon: 'tools',
    category: 'moving'
  },
  {
    _id: '3',
    arabicName: 'نقل عفش مع التغليف',
    englishName: 'Furniture Moving with Packaging',
    englishSlug: 'furniture-moving-with-packaging',
    popularity: 80,
    icon: 'box',
    category: 'moving'
  },
  {
    _id: '4',
    arabicName: 'شركة تخزين اثاث',
    englishName: 'Furniture Storage Company',
    englishSlug: 'furniture-storage-company',
    popularity: 70,
    icon: 'warehouse',
    category: 'storage'
  },
  {
    _id: '5',
    arabicName: 'ونش رفع اثاث',
    englishName: 'Furniture Lifting Crane',
    englishSlug: 'furniture-lifting-crane',
    popularity: 60,
    icon: 'crane',
    category: 'equipment'
  }
];

// Mock places data
export const mockPlaces = [
  {
    _id: '1',
    name: 'شركة النقل السريع',
    address: 'شارع الملك فهد، الرياض',
    phone: '+966 12 345 6789',
    website: 'https://example.com',
    rating: 4.5,
    reviews: 120,
    photos: ['https://placehold.co/400x300?text=Moving+Company+1'],
    location: {
      lat: 24.7136,
      lng: 46.6753
    },
    citySlug: 'riyadh',
    serviceSlug: 'furniture-moving-company',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '2',
    name: 'مؤسسة نقل الأثاث',
    address: 'شارع التحلية، جدة',
    phone: '+966 12 345 6790',
    website: 'https://example.com',
    rating: 4.2,
    reviews: 85,
    photos: ['https://placehold.co/400x300?text=Moving+Company+2'],
    location: {
      lat: 21.4858,
      lng: 39.1925
    },
    citySlug: 'jeddah',
    serviceSlug: 'furniture-moving-company',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '3',
    name: 'شركة النقل الأمين',
    address: 'شارع العزيزية، مكة المكرمة',
    phone: '+966 12 345 6791',
    website: 'https://example.com',
    rating: 4.7,
    reviews: 150,
    photos: ['https://placehold.co/400x300?text=Moving+Company+3'],
    location: {
      lat: 21.3891,
      lng: 39.8579
    },
    citySlug: 'makkah',
    serviceSlug: 'furniture-moving-company',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Function to get mock cities
export function getMockCities(limit = 100) {
  return mockCities.slice(0, limit);
}

// Function to get a mock city by slug
export function getMockCityBySlug(slug: string) {
  return mockCities.find(city => city.englishSlug === slug);
}

// Function to get mock services
export function getMockServices(limit = 100) {
  return mockServices.slice(0, limit);
}

// Function to get a mock service by slug
export function getMockServiceBySlug(slug: string) {
  return mockServices.find(service => service.englishSlug === slug);
}

// Function to get mock places
export function getMockPlaces(citySlug: string, serviceSlug: string, limit = 10) {
  return mockPlaces
    .filter(place => place.citySlug === citySlug && place.serviceSlug === serviceSlug)
    .slice(0, limit);
}
