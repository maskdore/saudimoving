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
  },
  {
    _id: '6',
    arabicName: 'شركات نقل العفش',
    englishName: 'Moving Companies',
    englishSlug: 'moving-companies',
    popularity: 95,
    icon: 'building',
    category: 'moving'
  }
];

// Mock places data
export const mockPlaces = [
  // Riyadh - Furniture Moving Company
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
    _id: '101',
    name: 'شركة الرياض للنقل',
    address: 'حي النخيل، الرياض',
    phone: '+966 12 345 6799',
    website: 'https://example.com',
    rating: 4.3,
    reviews: 95,
    photos: ['https://placehold.co/400x300?text=Riyadh+Moving'],
    location: {
      lat: 24.7236,
      lng: 46.6853
    },
    citySlug: 'riyadh',
    serviceSlug: 'furniture-moving-company',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Jeddah - Furniture Moving Company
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
    _id: '102',
    name: 'شركة جدة للنقل',
    address: 'حي الروضة، جدة',
    phone: '+966 12 345 6798',
    website: 'https://example.com',
    rating: 4.4,
    reviews: 105,
    photos: ['https://placehold.co/400x300?text=Jeddah+Moving'],
    location: {
      lat: 21.4958,
      lng: 39.2025
    },
    citySlug: 'jeddah',
    serviceSlug: 'furniture-moving-company',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Makkah - Furniture Moving Company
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
  },
  
  // Dammam - Furniture Moving Company
  {
    _id: '4',
    name: 'شركة الدمام للنقل',
    address: 'شارع الملك فهد، الدمام',
    phone: '+966 12 345 6792',
    website: 'https://example.com',
    rating: 4.6,
    reviews: 130,
    photos: ['https://placehold.co/400x300?text=Dammam+Moving'],
    location: {
      lat: 26.4207,
      lng: 50.0888
    },
    citySlug: 'dammam',
    serviceSlug: 'furniture-moving-company',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Madinah - Furniture Moving Company
  {
    _id: '5',
    name: 'شركة المدينة للنقل',
    address: 'شارع قباء، المدينة المنورة',
    phone: '+966 12 345 6793',
    website: 'https://example.com',
    rating: 4.5,
    reviews: 110,
    photos: ['https://placehold.co/400x300?text=Madinah+Moving'],
    location: {
      lat: 24.5247,
      lng: 39.5692
    },
    citySlug: 'madinah',
    serviceSlug: 'furniture-moving-company',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Riyadh - Furniture Moving with Disassembly and Assembly
  {
    _id: '6',
    name: 'شركة الفك والتركيب',
    address: 'حي الورود، الرياض',
    phone: '+966 12 345 6794',
    website: 'https://example.com',
    rating: 4.4,
    reviews: 95,
    photos: ['https://placehold.co/400x300?text=Disassembly+Company'],
    location: {
      lat: 24.7236,
      lng: 46.6853
    },
    citySlug: 'riyadh',
    serviceSlug: 'furniture-moving-with-disassembly-assembly',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Jeddah - Furniture Moving with Disassembly and Assembly
  {
    _id: '7',
    name: 'مؤسسة الفك والتركيب',
    address: 'حي الحمراء، جدة',
    phone: '+966 12 345 6795',
    website: 'https://example.com',
    rating: 4.3,
    reviews: 85,
    photos: ['https://placehold.co/400x300?text=Jeddah+Disassembly'],
    location: {
      lat: 21.4958,
      lng: 39.2025
    },
    citySlug: 'jeddah',
    serviceSlug: 'furniture-moving-with-disassembly-assembly',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Riyadh - Furniture Moving with Packaging
  {
    _id: '8',
    name: 'شركة التغليف المتميزة',
    address: 'حي الملز، الرياض',
    phone: '+966 12 345 6796',
    website: 'https://example.com',
    rating: 4.5,
    reviews: 100,
    photos: ['https://placehold.co/400x300?text=Packaging+Company'],
    location: {
      lat: 24.7136,
      lng: 46.6753
    },
    citySlug: 'riyadh',
    serviceSlug: 'furniture-moving-with-packaging',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Jeddah - Furniture Moving with Packaging
  {
    _id: '9',
    name: 'مؤسسة التغليف الذهبية',
    address: 'حي الشاطئ، جدة',
    phone: '+966 12 345 6797',
    website: 'https://example.com',
    rating: 4.2,
    reviews: 80,
    photos: ['https://placehold.co/400x300?text=Jeddah+Packaging'],
    location: {
      lat: 21.4858,
      lng: 39.1925
    },
    citySlug: 'jeddah',
    serviceSlug: 'furniture-moving-with-packaging',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Riyadh - Moving Companies
  {
    _id: '10',
    name: 'مجموعة شركات النقل المتحدة',
    address: 'طريق الملك عبدالله، الرياض',
    phone: '+966 12 345 7000',
    website: 'https://example.com',
    rating: 4.8,
    reviews: 220,
    photos: ['https://placehold.co/400x300?text=Moving+Companies+Riyadh'],
    location: {
      lat: 24.7336,
      lng: 46.6853
    },
    citySlug: 'riyadh',
    serviceSlug: 'moving-companies',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '11',
    name: 'تحالف شركات النقل السعودية',
    address: 'حي العليا، الرياض',
    phone: '+966 12 345 7001',
    website: 'https://example.com',
    rating: 4.6,
    reviews: 180,
    photos: ['https://placehold.co/400x300?text=Saudi+Moving+Alliance'],
    location: {
      lat: 24.7236,
      lng: 46.6953
    },
    citySlug: 'riyadh',
    serviceSlug: 'moving-companies',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Jeddah - Moving Companies
  {
    _id: '12',
    name: 'اتحاد شركات النقل بجدة',
    address: 'شارع فلسطين، جدة',
    phone: '+966 12 345 7002',
    website: 'https://example.com',
    rating: 4.7,
    reviews: 190,
    photos: ['https://placehold.co/400x300?text=Jeddah+Moving+Union'],
    location: {
      lat: 21.4958,
      lng: 39.2125
    },
    citySlug: 'jeddah',
    serviceSlug: 'moving-companies',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Makkah - Moving Companies
  {
    _id: '13',
    name: 'مجموعة شركات نقل مكة',
    address: 'شارع إبراهيم الخليل، مكة المكرمة',
    phone: '+966 12 345 7003',
    website: 'https://example.com',
    rating: 4.5,
    reviews: 160,
    photos: ['https://placehold.co/400x300?text=Makkah+Moving+Group'],
    location: {
      lat: 21.3891,
      lng: 39.8679
    },
    citySlug: 'makkah',
    serviceSlug: 'moving-companies',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Dammam - Moving Companies
  {
    _id: '14',
    name: 'تحالف شركات النقل بالدمام',
    address: 'طريق الملك فهد، الدمام',
    phone: '+966 12 345 7004',
    website: 'https://example.com',
    rating: 4.4,
    reviews: 150,
    photos: ['https://placehold.co/400x300?text=Dammam+Moving+Alliance'],
    location: {
      lat: 26.4307,
      lng: 50.0988
    },
    citySlug: 'dammam',
    serviceSlug: 'moving-companies',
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
