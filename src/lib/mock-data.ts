/**
 * Mock data provider for development
 * This file provides mock data when the MongoDB connection fails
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

// Mock services data (updated list of 69 services)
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
  {
    _id: '3',
    arabicName: 'شركات نقل',
    englishName: 'Moving Company',
    englishSlug: 'moving-company',
    popularity: 98,
    icon: 'truck',
    category: 'moving'
  },
  {
    _id: '4',
    arabicName: 'نقل منازل',
    englishName: 'House Moving',
    englishSlug: 'house-moving',
    popularity: 95,
    icon: 'home',
    category: 'moving'
  },
  {
    _id: '5',
    arabicName: 'نقل فلل',
    englishName: 'Villa Moving',
    englishSlug: 'villa-moving',
    popularity: 90,
    icon: 'home',
    category: 'moving'
  },
  {
    _id: '6',
    arabicName: 'نقل شقق',
    englishName: 'Apartment Moving',
    englishSlug: 'apartment-moving',
    popularity: 88,
    icon: 'building',
    category: 'moving'
  },
  {
    _id: '7',
    arabicName: 'نقل مكاتب',
    englishName: 'Office Moving',
    englishSlug: 'office-moving',
    popularity: 85,
    icon: 'briefcase',
    category: 'moving'
  },
  {
    _id: '8',
    arabicName: 'نقل محلات',
    englishName: 'Shop Moving',
    englishSlug: 'shop-moving',
    popularity: 82,
    icon: 'store',
    category: 'moving'
  },
  {
    _id: '9',
    arabicName: 'نقل مستودعات',
    englishName: 'Warehouse Moving',
    englishSlug: 'warehouse-moving',
    popularity: 80,
    icon: 'warehouse',
    category: 'moving'
  },
  {
    _id: '10',
    arabicName: 'نقل شركات',
    englishName: 'Company Moving',
    englishSlug: 'company-moving',
    popularity: 78,
    icon: 'building',
    category: 'moving'
  },
  {
    _id: '11',
    arabicName: 'نقل فنادق',
    englishName: 'Hotel Moving',
    englishSlug: 'hotel-moving',
    popularity: 75,
    icon: 'hotel',
    category: 'moving'
  },
  {
    _id: '12',
    arabicName: 'نقل مع التركيب',
    englishName: 'Moving with Assembly',
    englishSlug: 'moving-with-assembly',
    popularity: 72,
    icon: 'tools',
    category: 'moving'
  },
  {
    _id: '13',
    arabicName: 'نقل مع الفك',
    englishName: 'Moving with Disassembly',
    englishSlug: 'moving-with-disassembly',
    popularity: 70,
    icon: 'tools',
    category: 'moving'
  },
  {
    _id: '14',
    arabicName: 'نقل مع التأمين',
    englishName: 'Moving with Insurance',
    englishSlug: 'moving-with-insurance',
    popularity: 68,
    icon: 'shield',
    category: 'moving'
  },
  {
    _id: '15',
    arabicName: 'نقل مع الضمان',
    englishName: 'Moving with Guarantee',
    englishSlug: 'moving-with-guarantee',
    popularity: 65,
    icon: 'check-circle',
    category: 'moving'
  },
  {
    _id: '16',
    arabicName: 'نقل أثاث ثقيل',
    englishName: 'Heavy Furniture Moving',
    englishSlug: 'heavy-furniture-moving',
    popularity: 62,
    icon: 'weight',
    category: 'moving'
  },
  {
    _id: '17',
    arabicName: 'نقل مع التغليف',
    englishName: 'Moving with Packaging',
    englishSlug: 'moving-with-packaging',
    popularity: 60,
    icon: 'box',
    category: 'moving'
  },
  {
    _id: '18',
    arabicName: 'نقل مع التخزين',
    englishName: 'Moving with Storage',
    englishSlug: 'moving-with-storage',
    popularity: 58,
    icon: 'warehouse',
    category: 'storage'
  },
  {
    _id: '19',
    arabicName: 'نقل مع العمال',
    englishName: 'Moving with Workers',
    englishSlug: 'moving-with-workers',
    popularity: 55,
    icon: 'users',
    category: 'moving'
  },
  {
    _id: '20',
    arabicName: 'نقل بالشاحنات',
    englishName: 'Moving with Trucks',
    englishSlug: 'moving-with-trucks',
    popularity: 52,
    icon: 'truck',
    category: 'moving'
  },
  {
    _id: '21',
    arabicName: 'نقل مع التنظيف',
    englishName: 'Moving with Cleaning',
    englishSlug: 'moving-with-cleaning',
    popularity: 50,
    icon: 'broom',
    category: 'moving'
  },
  {
    _id: '22',
    arabicName: 'نقل دولي',
    englishName: 'International Moving',
    englishSlug: 'international-moving',
    popularity: 48,
    icon: 'globe',
    category: 'moving'
  },
  {
    _id: '23',
    arabicName: 'نقل بين المدن',
    englishName: 'Intercity Moving',
    englishSlug: 'intercity-moving',
    popularity: 45,
    icon: 'road',
    category: 'moving'
  },
  {
    _id: '24',
    arabicName: 'نقل محلي',
    englishName: 'Local Moving',
    englishSlug: 'local-moving',
    popularity: 42,
    icon: 'map-marker',
    category: 'moving'
  },
  {
    _id: '25',
    arabicName: 'نقل سريع',
    englishName: 'Express Moving',
    englishSlug: 'express-moving',
    popularity: 40,
    icon: 'bolt',
    category: 'moving'
  },
  {
    _id: '26',
    arabicName: 'نقل آمن',
    englishName: 'Safe Moving',
    englishSlug: 'safe-moving',
    popularity: 38,
    icon: 'lock',
    category: 'moving'
  },
  {
    _id: '27',
    arabicName: 'نقل بالونش',
    englishName: 'Crane Moving',
    englishSlug: 'crane-moving',
    popularity: 35,
    icon: 'crane',
    category: 'equipment'
  },
  {
    _id: '28',
    arabicName: 'نقل بيانو',
    englishName: 'Piano Moving',
    englishSlug: 'piano-moving',
    popularity: 32,
    icon: 'music',
    category: 'specialty'
  },
  {
    _id: '29',
    arabicName: 'نقل تحف',
    englishName: 'Antique Moving',
    englishSlug: 'antique-moving',
    popularity: 30,
    icon: 'gem',
    category: 'specialty'
  },
  {
    _id: '30',
    arabicName: 'نقل أعمال فنية',
    englishName: 'Art Moving',
    englishSlug: 'art-moving',
    popularity: 28,
    icon: 'paint-brush',
    category: 'specialty'
  },
  {
    _id: '31',
    arabicName: 'نقل صالات رياضية',
    englishName: 'Gym Moving',
    englishSlug: 'gym-moving',
    popularity: 25,
    icon: 'dumbbell',
    category: 'specialty'
  },
  {
    _id: '32',
    arabicName: 'نقل طاولات بلياردو',
    englishName: 'Pool Table Moving',
    englishSlug: 'pool-table-moving',
    popularity: 22,
    icon: 'table',
    category: 'specialty'
  },
  {
    _id: '33',
    arabicName: 'نقل مستشفيات',
    englishName: 'Hospital Moving',
    englishSlug: 'hospital-moving',
    popularity: 20,
    icon: 'hospital',
    category: 'commercial'
  },
  {
    _id: '34',
    arabicName: 'نقل مدارس',
    englishName: 'School Moving',
    englishSlug: 'school-moving',
    popularity: 18,
    icon: 'school',
    category: 'commercial'
  },
  {
    _id: '35',
    arabicName: 'نقل مطاعم',
    englishName: 'Restaurant Moving',
    englishSlug: 'restaurant-moving',
    popularity: 15,
    icon: 'utensils',
    category: 'commercial'
  },
  {
    _id: '36',
    arabicName: 'نقل مولات',
    englishName: 'Mall Moving',
    englishSlug: 'mall-moving',
    popularity: 12,
    icon: 'shopping-cart',
    category: 'commercial'
  },
  {
    _id: '37',
    arabicName: 'نقل مصانع',
    englishName: 'Factory Moving',
    englishSlug: 'factory-moving',
    popularity: 10,
    icon: 'industry',
    category: 'commercial'
  },
  {
    _id: '38',
    arabicName: 'نقل مواقع بناء',
    englishName: 'Construction Moving',
    englishSlug: 'construction-moving',
    popularity: 8,
    icon: 'hard-hat',
    category: 'commercial'
  },
  {
    _id: '39',
    arabicName: 'نقل حدائق',
    englishName: 'Garden Moving',
    englishSlug: 'garden-moving',
    popularity: 5,
    icon: 'leaf',
    category: 'specialty'
  },
  {
    _id: '40',
    arabicName: 'نقل مساجد',
    englishName: 'Mosque Moving',
    englishSlug: 'mosque-moving',
    popularity: 4,
    icon: 'mosque',
    category: 'specialty'
  },
  {
    _id: '41',
    arabicName: 'نقل مكتبات',
    englishName: 'Library Moving',
    englishSlug: 'library-moving',
    popularity: 3,
    icon: 'book',
    category: 'specialty'
  },
  {
    _id: '42',
    arabicName: 'نقل مختبرات',
    englishName: 'Laboratory Moving',
    englishSlug: 'laboratory-moving',
    popularity: 2,
    icon: 'flask',
    category: 'specialty'
  },
  {
    _id: '43',
    arabicName: 'شركة نقل عفش عمالة باكستانية',
    englishName: 'Pakistani Labor Furniture Moving Company',
    englishSlug: 'pakistani-labor-furniture-moving',
    popularity: 97,
    icon: 'users',
    category: 'moving'
  },
  {
    _id: '44',
    arabicName: 'نقل عفش بالرياض',
    englishName: 'Furniture Moving in Riyadh',
    englishSlug: 'furniture-moving-riyadh',
    popularity: 94,
    icon: 'map-pin',
    category: 'moving'
  },
  {
    _id: '45',
    arabicName: 'نقل عفش 24 ساعة',
    englishName: '24-Hour Furniture Moving',
    englishSlug: '24hour-furniture-moving',
    popularity: 80,
    icon: 'clock',
    category: 'moving'
  },
  {
    _id: '46',
    arabicName: 'نقل عفش بدون خدش',
    englishName: 'Scratch-Free Furniture Moving',
    englishSlug: 'scratch-free-furniture-moving',
    popularity: 79,
    icon: 'shield-alt',
    category: 'moving'
  },
  {
    _id: '47',
    arabicName: 'شركة نقل عفش مرخصة',
    englishName: 'Licensed Furniture Moving Company',
    englishSlug: 'licensed-furniture-moving-company',
    popularity: 77,
    icon: 'certificate',
    category: 'moving'
  },
  {
    _id: '48',
    arabicName: 'نقل عفش من الباب للباب',
    englishName: 'Door-to-Door Furniture Moving',
    englishSlug: 'door-to-door-furniture-moving',
    popularity: 85,
    icon: 'door-open',
    category: 'moving'
  },
  {
    _id: '49',
    arabicName: 'فني فك وتركيب اثاث ايكيا',
    englishName: 'IKEA Furniture Assembly/Disassembly Technician',
    englishSlug: 'ikea-furniture-technician',
    popularity: 87,
    icon: 'tools',
    category: 'specialty'
  },
  {
    _id: '50',
    arabicName: 'نقل عفش داخل وخارج المملكة',
    englishName: 'Furniture Moving Inside and Outside the Kingdom',
    englishSlug: 'furniture-moving-inside-outside-kingdom',
    popularity: 74,
    icon: 'globe-americas',
    category: 'moving'
  },
  {
    _id: '51',
    arabicName: 'نقل عفش مع تخزين لمدة شهر مجانا',
    englishName: 'Furniture Moving with Free One-Month Storage',
    englishSlug: 'furniture-moving-free-storage',
    popularity: 76,
    icon: 'warehouse',
    category: 'storage'
  },
  {
    _id: '52',
    arabicName: 'نقل عفش مكيفات وأجهزة كهربائية',
    englishName: 'Moving Furniture, Air Conditioners, and Electrical Appliances',
    englishSlug: 'furniture-appliances-moving',
    popularity: 73,
    icon: 'plug',
    category: 'specialty'
  },
  {
    _id: '53',
    arabicName: 'شراء اثاث مستعمل',
    englishName: 'Buying Used Furniture',
    englishSlug: 'buying-used-furniture',
    popularity: 88,
    icon: 'shopping-cart',
    category: 'specialty'
  },
  {
    _id: '54',
    arabicName: 'كراتين نقل العفش',
    englishName: 'Furniture Moving Boxes',
    englishSlug: 'furniture-moving-boxes',
    popularity: 72,
    icon: 'box',
    category: 'equipment'
  },
  {
    _id: '55',
    arabicName: 'اكياس تغليف الملابس للنقل',
    englishName: 'Clothing Packaging Bags for Moving',
    englishSlug: 'clothing-packaging-bags',
    popularity: 71,
    icon: 'tshirt',
    category: 'equipment'
  },
  {
    _id: '56',
    arabicName: 'تركيب غرف نوم صيني بعد النقل',
    englishName: 'Chinese Bedroom Furniture Assembly After Moving',
    englishSlug: 'chinese-bedroom-assembly',
    popularity: 70,
    icon: 'bed',
    category: 'specialty'
  },
  {
    _id: '57',
    arabicName: 'نقل بيوت شعر وخيام',
    englishName: 'Moving Tents and Marquees',
    englishSlug: 'moving-tents-marquees',
    popularity: 69,
    icon: 'campground',
    category: 'specialty'
  },
  {
    _id: '58',
    arabicName: 'نقل اثاث فاخر وراقي',
    englishName: 'Luxury and Elegant Furniture Moving',
    englishSlug: 'luxury-furniture-moving',
    popularity: 68,
    icon: 'crown',
    category: 'specialty'
  },
  {
    _id: '59',
    arabicName: 'نقل عفش مع تخزين لفترات طويلة',
    englishName: 'Furniture Moving with Long-term Storage',
    englishSlug: 'furniture-moving-long-term-storage',
    popularity: 67,
    icon: 'warehouse',
    category: 'storage'
  },
  {
    _id: '60',
    arabicName: 'حماية الاثاث من الخدش اثناء النقل',
    englishName: 'Protecting Furniture from Scratches During Moving',
    englishSlug: 'protecting-furniture-scratches',
    popularity: 66,
    icon: 'shield-alt',
    category: 'specialty'
  },
  {
    _id: '61',
    arabicName: 'نقل الاجهزة الدقيقة والحساسة',
    englishName: 'Moving Delicate and Sensitive Devices',
    englishSlug: 'moving-delicate-sensitive-devices',
    popularity: 65,
    icon: 'microchip',
    category: 'specialty'
  },
  {
    _id: '62',
    arabicName: 'نقل عفش القصور والفلل الفاخرة',
    englishName: 'Moving Furniture of Palaces and Luxury Villas',
    englishSlug: 'palaces-luxury-villas-moving',
    popularity: 64,
    icon: 'building',
    category: 'specialty'
  },
  {
    _id: '63',
    arabicName: 'نقل العفش في عطلة نهاية الأسبوع',
    englishName: 'Moving Furniture on Weekends',
    englishSlug: 'weekend-furniture-moving',
    popularity: 63,
    icon: 'calendar',
    category: 'moving'
  },
  {
    _id: '64',
    arabicName: 'كيفية تجهيز العفش للنقل',
    englishName: 'How to Prepare Furniture for Moving',
    englishSlug: 'prepare-furniture-for-moving',
    popularity: 62,
    icon: 'clipboard-list',
    category: 'moving'
  },
  {
    _id: '65',
    arabicName: 'افضل شركة نقل اثاث عسكري',
    englishName: 'Best Military Furniture Moving Company',
    englishSlug: 'best-military-furniture-moving',
    popularity: 61,
    icon: 'medal',
    category: 'specialty'
  },
  {
    _id: '66',
    arabicName: 'شركة نقل اثاث VIP',
    englishName: 'VIP Furniture Moving Company',
    englishSlug: 'vip-furniture-moving-company',
    popularity: 60,
    icon: 'star',
    category: 'specialty'
  },
  {
    _id: '67',
    arabicName: 'استشارات نقل العفش',
    englishName: 'Furniture Moving Consultations',
    englishSlug: 'furniture-moving-consultations',
    popularity: 59,
    icon: 'comments',
    category: 'specialty'
  },
  {
    _id: '68',
    arabicName: 'اسعار نقل العفش',
    englishName: 'Furniture Moving Prices',
    englishSlug: 'furniture-moving-prices',
    popularity: 95,
    icon: 'tag',
    category: 'moving'
  },
  {
    _id: '69',
    arabicName: 'عروض وخصومات نقل العفش',
    englishName: 'Furniture Moving Offers and Discounts',
    englishSlug: 'furniture-moving-offers-discounts',
    popularity: 58,
    icon: 'percent',
    category: 'moving'
  }
];

// Mock places array (simplified)
const mockPlaces: any[] = [];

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
  return mockPlaces.filter(place => place.citySlug === citySlug && place.serviceSlug === serviceSlug).slice(0, limit);
}
