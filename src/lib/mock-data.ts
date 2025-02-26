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
    _id: '42',
    arabicName: 'شركة نقل عفش عمالة فلبينية',
    englishName: 'Filipino Labor Furniture Moving',
    englishSlug: 'filipino-labor-moving',
    popularity: 99,
    icon: 'users',
    category: 'moving'
  },
  {
    _id: '41',
    arabicName: 'شركات نقل',
    englishName: 'Moving Companies',
    englishSlug: 'moving-companies',
    popularity: 98,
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

// Function to generate mock places for all services in all cities
function generateMockPlaces() {
  const cities = [
    {
      slug: 'riyadh',
      arabicName: 'الرياض',
      locations: [
        { lat: 24.7136, lng: 46.6753 },
        { lat: 24.7236, lng: 46.6853 },
        { lat: 24.7336, lng: 46.6953 },
        { lat: 24.7436, lng: 46.7053 }
      ],
      addresses: [
        'شارع الملك فهد، الرياض',
        'حي النخيل، الرياض',
        'طريق الملك عبدالله، الرياض',
        'حي العليا، الرياض',
        'حي الورود، الرياض',
        'حي الملز، الرياض'
      ]
    },
    {
      slug: 'jeddah',
      arabicName: 'جدة',
      locations: [
        { lat: 21.4858, lng: 39.1925 },
        { lat: 21.4958, lng: 39.2025 },
        { lat: 21.5058, lng: 39.2125 },
        { lat: 21.5158, lng: 39.2225 }
      ],
      addresses: [
        'شارع التحلية، جدة',
        'حي الروضة، جدة',
        'شارع فلسطين، جدة',
        'حي الحمراء، جدة',
        'حي الشاطئ، جدة'
      ]
    },
    {
      slug: 'makkah',
      arabicName: 'مكة المكرمة',
      locations: [
        { lat: 21.3891, lng: 39.8579 },
        { lat: 21.3991, lng: 39.8679 },
        { lat: 21.4091, lng: 39.8779 },
        { lat: 21.4191, lng: 39.8879 }
      ],
      addresses: [
        'شارع العزيزية، مكة المكرمة',
        'شارع إبراهيم الخليل، مكة المكرمة',
        'حي العوالي، مكة المكرمة',
        'حي الرصيفة، مكة المكرمة'
      ]
    },
    {
      slug: 'dammam',
      arabicName: 'الدمام',
      locations: [
        { lat: 26.4207, lng: 50.0888 },
        { lat: 26.4307, lng: 50.0988 },
        { lat: 26.4407, lng: 50.1088 },
        { lat: 26.4507, lng: 50.1188 }
      ],
      addresses: [
        'شارع الملك فهد، الدمام',
        'طريق الملك فهد، الدمام',
        'حي الشاطئ، الدمام',
        'حي الفيصلية، الدمام'
      ]
    },
    {
      slug: 'madinah',
      arabicName: 'المدينة المنورة',
      locations: [
        { lat: 24.5247, lng: 39.5692 },
        { lat: 24.5347, lng: 39.5792 },
        { lat: 24.5447, lng: 39.5892 },
        { lat: 24.5547, lng: 39.5992 }
      ],
      addresses: [
        'شارع قباء، المدينة المنورة',
        'حي العنابس، المدينة المنورة',
        'حي العوالي، المدينة المنورة',
        'حي الحرم، المدينة المنورة'
      ]
    }
  ];

  // Company name templates
  const companyNameTemplates = [
    'شركة {city} لـ{service}',
    'مؤسسة {service} المتميزة',
    'شركة {service} الاحترافية',
    'مجموعة {city} لخدمات {service}',
    'شركة {service} السريعة',
    'مؤسسة {service} الموثوقة',
    'شركة {service} المتحدة',
    'مجموعة {service} المتكاملة',
    'شركة {service} الأمين',
    'مؤسسة {service} الذهبية'
  ];

  // Generate a unique ID starting from the last used ID
  let lastId = 1000;
  function generateId() {
    lastId++;
    return lastId.toString();
  }

  // Generate a random rating between 3.5 and 5.0
  function generateRating() {
    return Math.round((3.5 + Math.random() * 1.5) * 10) / 10;
  }

  // Generate a random number of reviews between 50 and 250
  function generateReviews() {
    return Math.floor(50 + Math.random() * 200);
  }

  // Generate a random phone number
  function generatePhone() {
    const areaCode = '+966 1';
    const randomDigits = Math.floor(1000000 + Math.random() * 9000000);
    return `${areaCode}${randomDigits}`;
  }

  // Generate a company name based on templates
  function generateCompanyName(cityName: string, serviceName: string): string {
    const template = companyNameTemplates[Math.floor(Math.random() * companyNameTemplates.length)];
    return template.replace('{city}', cityName).replace('{service}', serviceName);
  }

  // Get service name from service object
  function getServiceName(service: { arabicName: string }): string {
    return service.arabicName;
  }

  // Generate mock places for all services in all cities
  const allMockPlaces: Array<{
    _id: string;
    name: string;
    address: string;
    phone: string;
    website: string;
    rating: number;
    reviews: number;
    photos: string[];
    location: { lat: number; lng: number };
    citySlug: string;
    serviceSlug: string;
    createdAt: Date;
    updatedAt: Date;
  }> = [];
  let idCounter = 100;

  // For each service
  mockServices.forEach((service) => {
    // For each city
    cities.forEach((city) => {
      // Generate 2 companies for each city-service combination
      for (let i = 0; i < 2; i++) {
        const locationIndex = Math.floor(Math.random() * city.locations.length);
        const addressIndex = Math.floor(Math.random() * city.addresses.length);
        
        const serviceName = getServiceName(service);
        const companyName = generateCompanyName(city.arabicName, serviceName);
        
        allMockPlaces.push({
          _id: (idCounter++).toString(),
          name: companyName,
          address: city.addresses[addressIndex],
          phone: generatePhone(),
          website: 'https://example.com',
          rating: generateRating(),
          reviews: generateReviews(),
          photos: [`https://placehold.co/400x300?text=${service.englishSlug}+${city.slug}`],
          location: city.locations[locationIndex],
          citySlug: city.slug,
          serviceSlug: service.englishSlug,
          createdAt: new Date(),
          updatedAt: new Date()
        });
      }
    });
  });

  return allMockPlaces;
}

// Generate all mock places
const mockPlaces = generateMockPlaces();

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
