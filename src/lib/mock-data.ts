/**
 * Mock data provider for development
 * This file provides mock data when the MongoDB connection fails
 */

// Import the complete list of 286 cities
import { mockCities as allMockCities } from './mock-cities-output.js';

// Export the complete cities list
export const mockCities = allMockCities;

// Add function to get mock cities
export function getMockCities() {
  return mockCities;
}

// Add function to get city by slug
export function getMockCityBySlug(slug: string) {
  return mockCities.find(city => city.englishSlug === slug);
}

// Mock services data (updated list of 72 services)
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
    popularity: 90,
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
    popularity: 80,
    icon: 'shopping-cart',
    category: 'moving'
  },
  {
    _id: '9',
    arabicName: 'نقل مستودعات',
    englishName: 'Warehouse Moving',
    englishSlug: 'warehouse-moving',
    popularity: 75,
    icon: 'warehouse',
    category: 'moving'
  },
  {
    _id: '10',
    arabicName: 'نقل شركات',
    englishName: 'Company Moving',
    englishSlug: 'company-moving',
    popularity: 75,
    icon: 'building',
    category: 'moving'
  },
  {
    _id: '11',
    arabicName: 'نقل فنادق',
    englishName: 'Hotel Moving',
    englishSlug: 'hotel-moving',
    popularity: 70,
    icon: 'hotel',
    category: 'moving'
  },
  {
    _id: '12',
    arabicName: 'نقل مع التركيب',
    englishName: 'Moving with Assembly',
    englishSlug: 'moving-with-assembly',
    popularity: 95,
    icon: 'tools',
    category: 'services'
  },
  {
    _id: '13',
    arabicName: 'نقل مع الفك',
    englishName: 'Moving with Disassembly',
    englishSlug: 'moving-with-disassembly',
    popularity: 95,
    icon: 'tools',
    category: 'services'
  },
  {
    _id: '14',
    arabicName: 'نقل مع التأمين',
    englishName: 'Moving with Insurance',
    englishSlug: 'moving-with-insurance',
    popularity: 90,
    icon: 'shield-alt',
    category: 'services'
  },
  {
    _id: '15',
    arabicName: 'نقل مع الضمان',
    englishName: 'Moving with Guarantee',
    englishSlug: 'moving-with-guarantee',
    popularity: 90,
    icon: 'certificate',
    category: 'services'
  },
  {
    _id: '16',
    arabicName: 'نقل أثاث ثقيل',
    englishName: 'Heavy Furniture Moving',
    englishSlug: 'heavy-furniture-moving',
    popularity: 85,
    icon: 'weight-hanging',
    category: 'specialty'
  },
  {
    _id: '17',
    arabicName: 'نقل مع التغليف',
    englishName: 'Moving with Packaging',
    englishSlug: 'moving-with-packaging',
    popularity: 95,
    icon: 'box',
    category: 'services'
  },
  {
    _id: '18',
    arabicName: 'نقل مع التخزين',
    englishName: 'Moving with Storage',
    englishSlug: 'moving-with-storage',
    popularity: 90,
    icon: 'archive',
    category: 'services'
  },
  {
    _id: '19',
    arabicName: 'نقل مع العمال',
    englishName: 'Moving with Workers',
    englishSlug: 'moving-with-workers',
    popularity: 95,
    icon: 'people-carry',
    category: 'services'
  },
  {
    _id: '20',
    arabicName: 'نقل بالشاحنات',
    englishName: 'Moving with Trucks',
    englishSlug: 'moving-with-trucks',
    popularity: 95,
    icon: 'truck-moving',
    category: 'services'
  },
  {
    _id: '21',
    arabicName: 'نقل مع التنظيف',
    englishName: 'Moving with Cleaning',
    englishSlug: 'moving-with-cleaning',
    popularity: 90,
    icon: 'broom',
    category: 'services'
  },
  {
    _id: '22',
    arabicName: 'نقل دولي',
    englishName: 'International Moving',
    englishSlug: 'international-moving',
    popularity: 85,
    icon: 'globe',
    category: 'moving'
  },
  {
    _id: '23',
    arabicName: 'نقل بين المدن',
    englishName: 'Intercity Moving',
    englishSlug: 'intercity-moving',
    popularity: 90,
    icon: 'road',
    category: 'moving'
  },
  {
    _id: '24',
    arabicName: 'نقل محلي',
    englishName: 'Local Moving',
    englishSlug: 'local-moving',
    popularity: 95,
    icon: 'map-marker-alt',
    category: 'moving'
  },
  {
    _id: '25',
    arabicName: 'نقل سريع',
    englishName: 'Express Moving',
    englishSlug: 'express-moving',
    popularity: 85,
    icon: 'shipping-fast',
    category: 'moving'
  },
  {
    _id: '26',
    arabicName: 'نقل آمن',
    englishName: 'Safe Moving',
    englishSlug: 'safe-moving',
    popularity: 90,
    icon: 'shield-alt',
    category: 'moving'
  },
  {
    _id: '27',
    arabicName: 'نقل بالونش',
    englishName: 'Crane Moving',
    englishSlug: 'crane-moving',
    popularity: 80,
    icon: 'truck-loading',
    category: 'specialty'
  },
  {
    _id: '28',
    arabicName: 'نقل بيانو',
    englishName: 'Piano Moving',
    englishSlug: 'piano-moving',
    popularity: 75,
    icon: 'music',
    category: 'specialty'
  },
  {
    _id: '29',
    arabicName: 'نقل تحف',
    englishName: 'Antique Moving',
    englishSlug: 'antique-moving',
    popularity: 75,
    icon: 'landmark',
    category: 'specialty'
  },
  {
    _id: '30',
    arabicName: 'نقل أعمال فنية',
    englishName: 'Art Moving',
    englishSlug: 'art-moving',
    popularity: 70,
    icon: 'paint-brush',
    category: 'specialty'
  },
  {
    _id: '31',
    arabicName: 'نقل صالات رياضية',
    englishName: 'Gym Moving',
    englishSlug: 'gym-moving',
    popularity: 70,
    icon: 'dumbbell',
    category: 'specialty'
  },
  {
    _id: '32',
    arabicName: 'نقل طاولات بلياردو',
    englishName: 'Pool Table Moving',
    englishSlug: 'pool-table-moving',
    popularity: 65,
    icon: 'table-tennis',
    category: 'specialty'
  },
  {
    _id: '33',
    arabicName: 'نقل مستشفيات',
    englishName: 'Hospital Moving',
    englishSlug: 'hospital-moving',
    popularity: 75,
    icon: 'hospital',
    category: 'specialty'
  },
  {
    _id: '34',
    arabicName: 'نقل مدارس',
    englishName: 'School Moving',
    englishSlug: 'school-moving',
    popularity: 75,
    icon: 'school',
    category: 'specialty'
  },
  {
    _id: '35',
    arabicName: 'نقل مطاعم',
    englishName: 'Restaurant Moving',
    englishSlug: 'restaurant-moving',
    popularity: 75,
    icon: 'utensils',
    category: 'specialty'
  },
  {
    _id: '36',
    arabicName: 'نقل مولات',
    englishName: 'Mall Moving',
    englishSlug: 'mall-moving',
    popularity: 70,
    icon: 'shopping-bag',
    category: 'specialty'
  },
  {
    _id: '37',
    arabicName: 'نقل مصانع',
    englishName: 'Factory Moving',
    englishSlug: 'factory-moving',
    popularity: 70,
    icon: 'industry',
    category: 'specialty'
  },
  {
    _id: '38',
    arabicName: 'نقل مواقع بناء',
    englishName: 'Construction Moving',
    englishSlug: 'construction-moving',
    popularity: 70,
    icon: 'hard-hat',
    category: 'specialty'
  },
  {
    _id: '39',
    arabicName: 'نقل حدائق',
    englishName: 'Garden Moving',
    englishSlug: 'garden-moving',
    popularity: 65,
    icon: 'leaf',
    category: 'specialty'
  },
  {
    _id: '40',
    arabicName: 'نقل مساجد',
    englishName: 'Mosque Moving',
    englishSlug: 'mosque-moving',
    popularity: 65,
    icon: 'mosque',
    category: 'specialty'
  },
  {
    _id: '41',
    arabicName: 'نقل مكتبات',
    englishName: 'Library Moving',
    englishSlug: 'library-moving',
    popularity: 65,
    icon: 'book',
    category: 'specialty'
  },
  {
    _id: '42',
    arabicName: 'نقل مختبرات',
    englishName: 'Laboratory Moving',
    englishSlug: 'laboratory-moving',
    popularity: 65,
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
    icon: 'truck',
    category: 'moving'
  },
  {
    _id: '45',
    arabicName: 'نقل عفش 24 ساعة',
    englishName: '24-Hour Furniture Moving',
    englishSlug: '24hour-furniture-moving',
    popularity: 85,
    icon: 'clock',
    category: 'moving'
  },
  {
    _id: '46',
    arabicName: 'نقل عفش بدون خدش',
    englishName: 'Scratch-Free Furniture Moving',
    englishSlug: 'scratch-free-furniture-moving',
    popularity: 90,
    icon: 'check-circle',
    category: 'moving'
  },
  {
    _id: '47',
    arabicName: 'شركة نقل عفش مرخصة',
    englishName: 'Licensed Furniture Moving Company',
    englishSlug: 'licensed-furniture-moving-company',
    popularity: 95,
    icon: 'certificate',
    category: 'moving'
  },
  {
    _id: '48',
    arabicName: 'نقل عفش من الباب للباب',
    englishName: 'Door-to-Door Furniture Moving',
    englishSlug: 'door-to-door-furniture-moving',
    popularity: 90,
    icon: 'door-open',
    category: 'moving'
  },
  {
    _id: '49',
    arabicName: 'فني فك وتركيب اثاث ايكيا',
    englishName: 'IKEA Furniture Assembly/Disassembly Technician',
    englishSlug: 'ikea-furniture-technician',
    popularity: 85,
    icon: 'tools',
    category: 'services'
  },
  {
    _id: '50',
    arabicName: 'نقل عفش داخل وخارج المملكة',
    englishName: 'Furniture Moving Inside and Outside the Kingdom',
    englishSlug: 'furniture-moving-inside-outside-kingdom',
    popularity: 88,
    icon: 'globe',
    category: 'moving'
  },
  {
    _id: '51',
    arabicName: 'نقل عفش مع تخزين لمدة شهر مجانا',
    englishName: 'Furniture Moving with Free One-Month Storage',
    englishSlug: 'furniture-moving-free-storage',
    popularity: 90,
    icon: 'archive',
    category: 'services'
  },
  {
    _id: '52',
    arabicName: 'نقل عفش مكيفات وأجهزة كهربائية',
    englishName: 'Moving Furniture, Air Conditioners, and Electrical Appliances',
    englishSlug: 'furniture-appliances-moving',
    popularity: 85,
    icon: 'plug',
    category: 'specialty'
  },
  {
    _id: '53',
    arabicName: 'شراء اثاث مستعمل',
    englishName: 'Buying Used Furniture',
    englishSlug: 'buying-used-furniture',
    popularity: 80,
    icon: 'shopping-cart',
    category: 'services'
  },
  {
    _id: '54',
    arabicName: 'كراتين نقل العفش',
    englishName: 'Furniture Moving Boxes',
    englishSlug: 'furniture-moving-boxes',
    popularity: 75,
    icon: 'box',
    category: 'supplies'
  },
  {
    _id: '55',
    arabicName: 'اكياس تغليف الملابس للنقل',
    englishName: 'Clothing Packaging Bags for Moving',
    englishSlug: 'clothing-packaging-bags',
    popularity: 75,
    icon: 'tshirt',
    category: 'supplies'
  },
  {
    _id: '56',
    arabicName: 'تركيب غرف نوم صيني بعد النقل',
    englishName: 'Chinese Bedroom Furniture Assembly After Moving',
    englishSlug: 'chinese-bedroom-assembly',
    popularity: 80,
    icon: 'bed',
    category: 'services'
  },
  {
    _id: '57',
    arabicName: 'نقل بيوت شعر وخيام',
    englishName: 'Moving Tents and Marquees',
    englishSlug: 'moving-tents-marquees',
    popularity: 70,
    icon: 'campground',
    category: 'specialty'
  },
  {
    _id: '58',
    arabicName: 'نقل اثاث فاخر وراقي',
    englishName: 'Luxury and Elegant Furniture Moving',
    englishSlug: 'luxury-furniture-moving',
    popularity: 85,
    icon: 'crown',
    category: 'specialty'
  },
  {
    _id: '59',
    arabicName: 'نقل عفش مع تخزين لفترات طويلة',
    englishName: 'Furniture Moving with Long-term Storage',
    englishSlug: 'furniture-moving-long-term-storage',
    popularity: 80,
    icon: 'warehouse',
    category: 'services'
  },
  {
    _id: '60',
    arabicName: 'خطوات نقل العفش بنجاح',
    englishName: 'Successful Furniture Moving Steps',
    englishSlug: 'successful-furniture-moving-steps',
    popularity: 75,
    icon: 'tasks',
    category: 'guides'
  },
  {
    _id: '61',
    arabicName: 'حماية الاثاث من الخدش اثناء النقل',
    englishName: 'Protecting Furniture from Scratches During Moving',
    englishSlug: 'protecting-furniture-scratches',
    popularity: 80,
    icon: 'shield-alt',
    category: 'guides'
  },
  {
    _id: '62',
    arabicName: 'نقل الاجهزة الدقيقة والحساسة',
    englishName: 'Moving Delicate and Sensitive Devices',
    englishSlug: 'moving-delicate-sensitive-devices',
    popularity: 85,
    icon: 'microscope',
    category: 'specialty'
  },
  {
    _id: '63',
    arabicName: 'نقل عفش القصور والفلل الفاخرة',
    englishName: 'Moving Furniture of Palaces and Luxury Villas',
    englishSlug: 'palaces-luxury-villas-moving',
    popularity: 75,
    icon: 'building',
    category: 'specialty'
  },
  {
    _id: '64',
    arabicName: 'نقل العفش في عطلة نهاية الأسبوع',
    englishName: 'Moving Furniture on Weekends',
    englishSlug: 'weekend-furniture-moving',
    popularity: 80,
    icon: 'calendar',
    category: 'moving'
  },
  {
    _id: '65',
    arabicName: 'كيفية تجهيز العفش للنقل',
    englishName: 'How to Prepare Furniture for Moving',
    englishSlug: 'prepare-furniture-for-moving',
    popularity: 85,
    icon: 'clipboard-list',
    category: 'guides'
  },
  {
    _id: '66',
    arabicName: 'افضل شركة نقل اثاث عسكري',
    englishName: 'Best Military Furniture Moving Company',
    englishSlug: 'best-military-furniture-moving',
    popularity: 70,
    icon: 'medal',
    category: 'specialty'
  },
  {
    _id: '67',
    arabicName: 'شركة نقل اثاث VIP',
    englishName: 'VIP Furniture Moving Company',
    englishSlug: 'vip-furniture-moving-company',
    popularity: 85,
    icon: 'star',
    category: 'specialty'
  },
  {
    _id: '68',
    arabicName: 'استشارات نقل العفش',
    englishName: 'Furniture Moving Consultations',
    englishSlug: 'furniture-moving-consultations',
    popularity: 75,
    icon: 'comments',
    category: 'services'
  },
  {
    _id: '69',
    arabicName: 'شركة نقل عفش ذوي الاحتياجات الخاصة',
    englishName: 'Special Needs Furniture Moving Company',
    englishSlug: 'special-needs-furniture-moving',
    popularity: 70,
    icon: 'wheelchair',
    category: 'specialty'
  },
  {
    _id: '70',
    arabicName: 'افكار لترتيب العفش بعد النقل',
    englishName: 'Ideas for Arranging Furniture After Moving',
    englishSlug: 'furniture-arranging-ideas',
    popularity: 75,
    icon: 'lightbulb',
    category: 'guides'
  },
  {
    _id: '71',
    arabicName: 'اسعار نقل العفش',
    englishName: 'Furniture Moving Prices',
    englishSlug: 'furniture-moving-prices',
    popularity: 90,
    icon: 'money-bill',
    category: 'services'
  },
  {
    _id: '72',
    arabicName: 'عروض وخصومات نقل العفش',
    englishName: 'Furniture Moving Offers and Discounts',
    englishSlug: 'furniture-moving-offers-discounts',
    popularity: 85,
    icon: 'tags',
    category: 'services'
  }
];

// Add function to get mock services
export function getMockServices(limit?: number) {
  if (limit) {
    return mockServices.slice(0, limit);
  }
  return mockServices;
}

// Add function to get service by slug
export function getMockServiceBySlug(slug: string) {
  return mockServices.find(service => service.englishSlug === slug);
}
