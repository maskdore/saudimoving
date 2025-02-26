/**
 * Company data from Google Sheet
 * Source: https://docs.google.com/spreadsheets/d/1lsBxjPJ79TTgkUdvNEmagpFNLGFsu3NiEV1faa9N7H0/edit
 */

export interface CompanyData {
  id: string;
  cityName: string;
  companyName: string;
  shortDescription: string;
  images: string[];
  services: string[];
  rating: number;
  reviews: number;
  phone: string;
  website?: string;
  address?: string;
}

export const companies: CompanyData[] = [
  {
    id: 'jeddah-1',
    cityName: 'jeddah',
    companyName: 'نقل عفش - تركيب - فك',
    shortDescription: 'نقدم جميع خدمات النقل والفك والتركيب والتغليف',
    images: ['https://lh3.googleusercontent.com/p/AF1QipMQMf7KeYXe_JIpCPa-zXlQUbOdIgBSWsEX7Plx=s1360-w1360-h1020'],
    services: ['نقل عفش', 'فك وتركيب', 'تغليف'],
    rating: 4.7,
    reviews: 230,
    phone: '0500000000',
    address: 'جدة، المملكة العربية السعودية'
  },
  {
    id: 'riyadh-1',
    cityName: 'riyadh',
    companyName: 'شركة نقل عفش بالرياض',
    shortDescription: 'الشركة الرائدة لخدمات نقل الأثاث بالرياض',
    images: ['https://lh3.googleusercontent.com/p/AF1QipMQMf7KeYXe_JIpCPa-zXlQUbOdIgBSWsEX7Plx=s1360-w1360-h1020'],
    services: ['نقل عفش', 'فك وتركيب', 'تغليف', 'تخزين'],
    rating: 5.0,
    reviews: 82,
    phone: '0500000000',
    address: 'الرياض، المملكة العربية السعودية'
  }
];

/**
 * Get companies by city name
 * @param cityName City name (e.g., 'jeddah', 'riyadh')
 * @returns Array of companies in the specified city
 */
export function getCompaniesByCity(cityName: string): CompanyData[] {
  return companies.filter(company => company.cityName.toLowerCase() === cityName.toLowerCase());
}

/**
 * Get all cities that have companies
 * @returns Array of unique city names
 */
export function getAllCities(): string[] {
  const cities = new Set(companies.map(company => company.cityName.toLowerCase()));
  return Array.from(cities);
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
    custom_services: company.services
  };
}
