/**
 * Company data from Google Sheet
 * Source: https://docs.google.com/spreadsheets/d/1lsBxjPJ79TTgkUdvNEmagpFNLGFsu3NiEV1faa9N7H0/edit
 * 
 * This file simulates data that would be fetched from a Google Sheet.
 * In a production environment, this would be dynamically loaded from the sheet.
 */

export interface CompanyData {
  id: string;
  cityName: string;
  companyName: string;
  shortDescription: string;
  images: string[];
  services: string[];
  serviceTypes: string[]; // Service slugs for filtering
  rating: number;
  reviews: number;
  phone: string;
  website?: string;
  address?: string;
  featured?: boolean;
  active?: boolean;
}

// Map of Arabic service names to English slugs
const serviceNameToSlugMap: Record<string, string> = {
  'نقل عفش': 'furniture-moving',
  'شركة نقل عفش عمالة فلبينية': 'filipino-labor-moving',
  'نقل عفش عمالة فلبينية': 'filipino-labor-moving',
  'نقل منازل': 'house-moving',
  'نقل فلل': 'villa-moving',
  'نقل شقق': 'apartment-moving',
  'نقل مكاتب': 'office-moving',
  'نقل محلات': 'shop-moving',
  'نقل مستودعات': 'warehouse-moving',
  'نقل شركات': 'company-moving',
  'نقل فنادق': 'hotel-moving',
  'نقل مع التركيب': 'moving-with-assembly',
  'نقل مع الفك': 'moving-with-disassembly',
  'نقل مع التأمين': 'moving-with-insurance',
  'نقل مع الضمان': 'moving-with-guarantee',
  'نقل أثاث ثقيل': 'heavy-furniture-moving',
  'نقل مع التغليف': 'moving-with-packaging',
  'نقل مع التخزين': 'moving-with-storage',
  'نقل مع العمال': 'moving-with-workers',
  'نقل بالشاحنات': 'moving-with-trucks',
  'نقل مع التنظيف': 'moving-with-cleaning',
  'نقل دولي': 'international-moving',
  'نقل بين المدن': 'intercity-moving',
  'نقل محلي': 'local-moving',
  'نقل سريع': 'express-moving',
  'نقل آمن': 'safe-moving',
  'نقل بالونش': 'crane-moving',
  'نقل بيانو': 'piano-moving',
  'نقل تحف': 'antique-moving',
  'نقل أعمال فنية': 'art-moving',
  'نقل صالات رياضية': 'gym-moving',
  'نقل طاولات بلياردو': 'pool-table-moving',
  'نقل مستشفيات': 'hospital-moving',
  'نقل مدارس': 'school-moving',
  'نقل مطاعم': 'restaurant-moving',
  'نقل مولات': 'mall-moving',
  'نقل مصانع': 'factory-moving',
  'نقل مواقع بناء': 'construction-moving',
  'نقل حدائق': 'garden-moving',
  'نقل مساجد': 'mosque-moving',
  'نقل مكتبات': 'library-moving',
  'نقل مختبرات': 'laboratory-moving',
  'فك وتركيب': 'moving-with-assembly',
  'تغليف': 'moving-with-packaging',
  'تخزين': 'moving-with-storage'
};

// Helper function to convert Arabic service names to English slugs
function getServiceSlugs(services: string[]): string[] {
  return services.map(service => serviceNameToSlugMap[service] || 'furniture-moving');
}

export const companies: CompanyData[] = [
  {
    id: 'jeddah-1',
    cityName: 'jeddah',
    companyName: 'نقل عفش - تركيب - فك',
    shortDescription: 'نقدم جميع خدمات النقل والفك والتركيب والتغليف',
    images: ['/images/placeholder-business.jpg'],
    services: ['نقل عفش', 'فك وتركيب', 'تغليف'],
    serviceTypes: ['furniture-moving', 'moving-with-assembly', 'moving-with-packaging'],
    rating: 4.7,
    reviews: 230,
    phone: '+966 54 365 4700',
    address: 'جدة، المملكة العربية السعودية',
    featured: true,
    active: true
  },
  {
    id: 'riyadh-3',
    cityName: 'riyadh',
    companyName: 'شركة نقل عفش عمالة فلبينية',
    shortDescription: 'خدمات نقل عفش احترافية بأيدي عمالة فلبينية مدربة',
    images: ['/images/placeholder-business.jpg'],
    services: ['نقل عفش عمالة فلبينية', 'فك وتركيب', 'تغليف'],
    serviceTypes: ['filipino-labor-moving', 'moving-with-assembly', 'moving-with-packaging'],
    rating: 4.9,
    reviews: 175,
    phone: '+966 54 365 4700',
    address: 'حي العليا، الرياض، المملكة العربية السعودية',
    featured: true,
    active: true
  },
  {
    id: 'riyadh-1',
    cityName: 'riyadh',
    companyName: 'شركة نقل عفش بالرياض',
    shortDescription: 'الشركة الرائدة لخدمات نقل الأثاث بالرياض',
    images: ['/images/placeholder-business.jpg'],
    services: ['نقل عفش', 'فك وتركيب', 'تغليف', 'تخزين'],
    serviceTypes: ['furniture-moving', 'moving-with-assembly', 'moving-with-packaging', 'moving-with-storage'],
    rating: 5.0,
    reviews: 82,
    phone: '+966 54 365 4700',
    address: 'الرياض، المملكة العربية السعودية',
    featured: true,
    active: true
  },
  {
    id: 'jeddah-2',
    cityName: 'jeddah',
    companyName: 'شركة النقل السريع',
    shortDescription: 'خدمات نقل سريعة وآمنة في جميع أنحاء جدة',
    images: ['/images/placeholder-business.jpg'],
    services: ['نقل عفش', 'نقل سريع', 'نقل آمن'],
    serviceTypes: ['furniture-moving', 'express-moving', 'safe-moving'],
    rating: 4.5,
    reviews: 120,
    phone: '+966 54 365 4700',
    address: 'حي الروضة، جدة، المملكة العربية السعودية',
    active: true
  },
  {
    id: 'riyadh-2',
    cityName: 'riyadh',
    companyName: 'شركة النقل المتكامل',
    shortDescription: 'خدمات نقل متكاملة مع الفك والتركيب والتغليف',
    images: ['/images/placeholder-business.jpg'],
    services: ['نقل عفش', 'نقل منازل', 'نقل مكاتب', 'فك وتركيب'],
    serviceTypes: ['furniture-moving', 'house-moving', 'office-moving', 'moving-with-assembly'],
    rating: 4.8,
    reviews: 150,
    phone: '+966 54 365 4700',
    address: 'حي النخيل، الرياض، المملكة العربية السعودية',
    active: true
  }
];

/**
 * Get companies by city name
 * @param cityName City name (e.g., 'jeddah', 'riyadh')
 * @returns Array of companies in the specified city
 */
export function getCompaniesByCity(cityName: string): CompanyData[] {
  return companies.filter(company => 
    company.cityName.toLowerCase() === cityName.toLowerCase() && 
    company.active !== false
  );
}

/**
 * Get companies by service type
 * @param serviceSlug Service slug (e.g., 'furniture-moving')
 * @returns Array of companies offering the specified service
 */
export function getCompaniesByService(serviceSlug: string): CompanyData[] {
  return companies.filter(company => 
    company.serviceTypes.includes(serviceSlug) && 
    company.active !== false
  );
}

/**
 * Get companies by city and service
 * @param cityName City name (e.g., 'jeddah', 'riyadh')
 * @param serviceSlug Service slug (e.g., 'furniture-moving')
 * @returns Array of companies in the specified city offering the specified service
 */
export function getCompaniesByCityAndService(cityName: string, serviceSlug: string): CompanyData[] {
  return companies.filter(company => 
    company.cityName.toLowerCase() === cityName.toLowerCase() && 
    company.serviceTypes.includes(serviceSlug) && 
    company.active !== false
  );
}

/**
 * Get all cities that have companies
 * @returns Array of unique city names
 */
export function getAllCities(): string[] {
  const cities = new Set(
    companies
      .filter(company => company.active !== false)
      .map(company => company.cityName.toLowerCase())
  );
  return Array.from(cities);
}

/**
 * Get all services offered by companies
 * @returns Array of unique service slugs
 */
export function getAllServices(): string[] {
  const services = new Set<string>();
  companies
    .filter(company => company.active !== false)
    .forEach(company => {
      company.serviceTypes.forEach(service => services.add(service));
    });
  return Array.from(services);
}

/**
 * Convert company data to business format used by BusinessCard component
 * @param company Company data
 * @returns Business object compatible with BusinessCard component
 */
export function companyToBusiness(company: CompanyData): any {
  return {
    place_id: company.id,
    name: company.companyName,
    rating: company.rating,
    user_ratings_total: company.reviews,
    vicinity: company.address,
    photos: company.images.map(url => ({ photo_reference: url })),
    formatted_phone_number: company.phone,
    website: company.website,
    types: company.services.map(service => {
      if (service.includes('نقل')) return 'moving_company';
      if (service.includes('تخزين')) return 'storage';
      if (service.includes('تغليف')) return 'packaging';
      if (service.includes('فك') || service.includes('تركيب')) return 'assembly';
      return 'service';
    }),
    // Add custom fields for enhanced business card
    custom_description: company.shortDescription,
    custom_services: company.services,
    featured: company.featured
  };
}
