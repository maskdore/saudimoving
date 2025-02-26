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
    englishName: 'Furniture Moving',
    englishSlug: 'furniture-moving',
    popularity: 100,
    icon: 'truck',
    category: 'moving'
  },
  {
    _id: '2',
    arabicName: 'نقل منازل',
    englishName: 'House Moving',
    englishSlug: 'house-moving',
    popularity: 95,
    icon: 'home',
    category: 'moving'
  },
  {
    _id: '3',
    arabicName: 'نقل فلل',
    englishName: 'Villa Moving',
    englishSlug: 'villa-moving',
    popularity: 90,
    icon: 'home',
    category: 'moving'
  },
  {
    _id: '4',
    arabicName: 'نقل شقق',
    englishName: 'Apartment Moving',
    englishSlug: 'apartment-moving',
    popularity: 88,
    icon: 'building',
    category: 'moving'
  },
  {
    _id: '5',
    arabicName: 'نقل مكاتب',
    englishName: 'Office Moving',
    englishSlug: 'office-moving',
    popularity: 85,
    icon: 'briefcase',
    category: 'moving'
  },
  {
    _id: '6',
    arabicName: 'نقل محلات',
    englishName: 'Shop Moving',
    englishSlug: 'shop-moving',
    popularity: 82,
    icon: 'store',
    category: 'moving'
  },
  {
    _id: '7',
    arabicName: 'نقل مستودعات',
    englishName: 'Warehouse Moving',
    englishSlug: 'warehouse-moving',
    popularity: 80,
    icon: 'warehouse',
    category: 'moving'
  },
  {
    _id: '8',
    arabicName: 'نقل شركات',
    englishName: 'Company Moving',
    englishSlug: 'company-moving',
    popularity: 78,
    icon: 'building',
    category: 'moving'
  },
  {
    _id: '9',
    arabicName: 'نقل فنادق',
    englishName: 'Hotel Moving',
    englishSlug: 'hotel-moving',
    popularity: 75,
    icon: 'hotel',
    category: 'moving'
  },
  {
    _id: '10',
    arabicName: 'نقل مع التركيب',
    englishName: 'Moving with Assembly',
    englishSlug: 'moving-with-assembly',
    popularity: 72,
    icon: 'tools',
    category: 'moving'
  },
  {
    _id: '11',
    arabicName: 'نقل مع الفك',
    englishName: 'Moving with Disassembly',
    englishSlug: 'moving-with-disassembly',
    popularity: 70,
    icon: 'tools',
    category: 'moving'
  },
  {
    _id: '12',
    arabicName: 'نقل مع التأمين',
    englishName: 'Moving with Insurance',
    englishSlug: 'moving-with-insurance',
    popularity: 68,
    icon: 'shield',
    category: 'moving'
  },
  {
    _id: '13',
    arabicName: 'نقل مع الضمان',
    englishName: 'Moving with Guarantee',
    englishSlug: 'moving-with-guarantee',
    popularity: 65,
    icon: 'check-circle',
    category: 'moving'
  },
  {
    _id: '14',
    arabicName: 'نقل أثاث ثقيل',
    englishName: 'Heavy Furniture Moving',
    englishSlug: 'heavy-furniture-moving',
    popularity: 62,
    icon: 'weight',
    category: 'moving'
  },
  {
    _id: '15',
    arabicName: 'نقل مع التغليف',
    englishName: 'Moving with Packaging',
    englishSlug: 'moving-with-packaging',
    popularity: 60,
    icon: 'box',
    category: 'moving'
  },
  {
    _id: '16',
    arabicName: 'نقل مع التخزين',
    englishName: 'Moving with Storage',
    englishSlug: 'moving-with-storage',
    popularity: 58,
    icon: 'warehouse',
    category: 'storage'
  },
  {
    _id: '17',
    arabicName: 'نقل مع العمال',
    englishName: 'Moving with Workers',
    englishSlug: 'moving-with-workers',
    popularity: 55,
    icon: 'users',
    category: 'moving'
  },
  {
    _id: '18',
    arabicName: 'نقل بالشاحنات',
    englishName: 'Moving with Trucks',
    englishSlug: 'moving-with-trucks',
    popularity: 52,
    icon: 'truck',
    category: 'moving'
  },
  {
    _id: '19',
    arabicName: 'نقل مع التنظيف',
    englishName: 'Moving with Cleaning',
    englishSlug: 'moving-with-cleaning',
    popularity: 50,
    icon: 'broom',
    category: 'moving'
  },
  {
    _id: '20',
    arabicName: 'نقل دولي',
    englishName: 'International Moving',
    englishSlug: 'international-moving',
    popularity: 48,
    icon: 'globe',
    category: 'moving'
  },
  {
    _id: '21',
    arabicName: 'نقل بين المدن',
    englishName: 'Intercity Moving',
    englishSlug: 'intercity-moving',
    popularity: 45,
    icon: 'road',
    category: 'moving'
  },
  {
    _id: '22',
    arabicName: 'نقل محلي',
    englishName: 'Local Moving',
    englishSlug: 'local-moving',
    popularity: 42,
    icon: 'map-marker',
    category: 'moving'
  },
  {
    _id: '23',
    arabicName: 'نقل سريع',
    englishName: 'Express Moving',
    englishSlug: 'express-moving',
    popularity: 40,
    icon: 'bolt',
    category: 'moving'
  },
  {
    _id: '24',
    arabicName: 'نقل آمن',
    englishName: 'Safe Moving',
    englishSlug: 'safe-moving',
    popularity: 38,
    icon: 'lock',
    category: 'moving'
  },
  {
    _id: '25',
    arabicName: 'نقل بالونش',
    englishName: 'Crane Moving',
    englishSlug: 'crane-moving',
    popularity: 35,
    icon: 'crane',
    category: 'equipment'
  },
  {
    _id: '26',
    arabicName: 'نقل بيانو',
    englishName: 'Piano Moving',
    englishSlug: 'piano-moving',
    popularity: 32,
    icon: 'music',
    category: 'specialty'
  },
  {
    _id: '27',
    arabicName: 'نقل تحف',
    englishName: 'Antique Moving',
    englishSlug: 'antique-moving',
    popularity: 30,
    icon: 'gem',
    category: 'specialty'
  },
  {
    _id: '28',
    arabicName: 'نقل أعمال فنية',
    englishName: 'Art Moving',
    englishSlug: 'art-moving',
    popularity: 28,
    icon: 'paint-brush',
    category: 'specialty'
  },
  {
    _id: '29',
    arabicName: 'نقل صالات رياضية',
    englishName: 'Gym Moving',
    englishSlug: 'gym-moving',
    popularity: 25,
    icon: 'dumbbell',
    category: 'specialty'
  },
  {
    _id: '30',
    arabicName: 'نقل طاولات بلياردو',
    englishName: 'Pool Table Moving',
    englishSlug: 'pool-table-moving',
    popularity: 22,
    icon: 'table',
    category: 'specialty'
  },
  {
    _id: '31',
    arabicName: 'نقل مستشفيات',
    englishName: 'Hospital Moving',
    englishSlug: 'hospital-moving',
    popularity: 20,
    icon: 'hospital',
    category: 'commercial'
  },
  {
    _id: '32',
    arabicName: 'نقل مدارس',
    englishName: 'School Moving',
    englishSlug: 'school-moving',
    popularity: 18,
    icon: 'school',
    category: 'commercial'
  },
  {
    _id: '33',
    arabicName: 'نقل مطاعم',
    englishName: 'Restaurant Moving',
    englishSlug: 'restaurant-moving',
    popularity: 15,
    icon: 'utensils',
    category: 'commercial'
  },
  {
    _id: '34',
    arabicName: 'نقل مولات',
    englishName: 'Mall Moving',
    englishSlug: 'mall-moving',
    popularity: 12,
    icon: 'shopping-cart',
    category: 'commercial'
  },
  {
    _id: '35',
    arabicName: 'نقل مصانع',
    englishName: 'Factory Moving',
    englishSlug: 'factory-moving',
    popularity: 10,
    icon: 'industry',
    category: 'commercial'
  },
  {
    _id: '36',
    arabicName: 'نقل مواقع بناء',
    englishName: 'Construction Moving',
    englishSlug: 'construction-moving',
    popularity: 8,
    icon: 'hard-hat',
    category: 'commercial'
  },
  {
    _id: '37',
    arabicName: 'نقل حدائق',
    englishName: 'Garden Moving',
    englishSlug: 'garden-moving',
    popularity: 5,
    icon: 'leaf',
    category: 'specialty'
  },
  {
    _id: '38',
    arabicName: 'نقل مساجد',
    englishName: 'Mosque Moving',
    englishSlug: 'mosque-moving',
    popularity: 4,
    icon: 'mosque',
    category: 'specialty'
  },
  {
    _id: '39',
    arabicName: 'نقل مكتبات',
    englishName: 'Library Moving',
    englishSlug: 'library-moving',
    popularity: 3,
    icon: 'book',
    category: 'specialty'
  },
  {
    _id: '40',
    arabicName: 'نقل مختبرات',
    englishName: 'Laboratory Moving',
    englishSlug: 'laboratory-moving',
    popularity: 2,
    icon: 'flask',
    category: 'specialty'
  }
];

// Mock places data
export const mockPlaces = [
  // Riyadh - Furniture Moving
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
    serviceSlug: 'furniture-moving',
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
    serviceSlug: 'furniture-moving',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Jeddah - Furniture Moving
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
    serviceSlug: 'furniture-moving',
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
    serviceSlug: 'furniture-moving',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Makkah - Furniture Moving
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
    serviceSlug: 'furniture-moving',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Dammam - Furniture Moving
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
    serviceSlug: 'furniture-moving',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Madinah - Furniture Moving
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
    serviceSlug: 'furniture-moving',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Riyadh - Moving with Disassembly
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
    serviceSlug: 'moving-with-disassembly',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Jeddah - Moving with Disassembly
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
    serviceSlug: 'moving-with-disassembly',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Riyadh - Moving with Packaging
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
    serviceSlug: 'moving-with-packaging',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Jeddah - Moving with Packaging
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
    serviceSlug: 'moving-with-packaging',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Riyadh - House Moving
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
    serviceSlug: 'house-moving',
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
    serviceSlug: 'house-moving',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Jeddah - House Moving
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
    serviceSlug: 'house-moving',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Makkah - House Moving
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
    serviceSlug: 'house-moving',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  
  // Dammam - House Moving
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
    serviceSlug: 'house-moving',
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
