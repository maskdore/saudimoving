import { NextRequest, NextResponse } from 'next/server';

// Define company type for TypeScript
interface Company {
  _id: string;
  name: string;
  description: string;
  address: string;
  phone: string;
  website: string;
  rating: number;
  review_count: number;
  services: string[];
  photos: string[];
  hours: {
    [key: string]: { open: string; close: string };
  };
  created_at: string;
  updated_at: string;
  city?: string;
  cityName?: string;
  cityArabicName?: string;
  place_id?: string;
  vicinity?: string;
  formatted_phone_number?: string;
  user_ratings_total?: number;
  types?: string[];
  opening_hours?: {
    open_now?: boolean;
    weekday_text?: string[];
  };
}

// Static mock places data
const mockPlacesData: Company[] = [
  // Riyadh Companies
  {
    _id: 'mock-company-0',
    name: 'شركة الرياض المتميزة لـنقل العفش',
    description: 'نقدم خدمات نقل العفش في الرياض بأعلى جودة وأفضل الأسعار. خبرة أكثر من 5 سنوات في المجال.',
    address: 'الرياض، حي النزهة',
    phone: '+966 54 365 4700',
    website: 'https://example-0.com',
    rating: 4.5,
    review_count: 124,
    services: ['furniture-moving-company', 'furniture-assembly', 'furniture-packing'],
    photos: [
      `/images/placeholder-business.jpg`,
      `/images/placeholder-business.jpg`
    ],
    hours: {
      monday: { open: '08:00', close: '20:00' },
      tuesday: { open: '08:00', close: '20:00' },
      wednesday: { open: '08:00', close: '20:00' },
      thursday: { open: '08:00', close: '20:00' },
      friday: { open: '13:00', close: '20:00' },
      saturday: { open: '08:00', close: '20:00' },
      sunday: { open: '08:00', close: '20:00' }
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    city: 'riyadh',
    cityName: 'riyadh',
    cityArabicName: 'الرياض',
    place_id: 'mock-place-id-0',
    vicinity: 'الرياض، حي النزهة',
    formatted_phone_number: '+966 54 365 4700',
    user_ratings_total: 124,
    types: ['moving_company', 'furniture_store'],
    opening_hours: {
      open_now: true
    }
  },
  {
    _id: 'mock-company-1',
    name: 'مؤسسة الرياض الرائدة لـنقل العفش',
    description: 'نقدم خدمات نقل العفش في الرياض بأعلى جودة وأفضل الأسعار. خبرة أكثر من 6 سنوات في المجال.',
    address: 'الرياض، حي العليا',
    phone: '+966 54 365 4700',
    website: 'https://example-1.com',
    rating: 4.7,
    review_count: 89,
    services: ['furniture-moving-company', 'house-moving'],
    photos: [
      `/images/placeholder-business.jpg`,
      `/images/placeholder-business.jpg`
    ],
    hours: {
      monday: { open: '08:00', close: '20:00' },
      tuesday: { open: '08:00', close: '20:00' },
      wednesday: { open: '08:00', close: '20:00' },
      thursday: { open: '08:00', close: '20:00' },
      friday: { open: '13:00', close: '20:00' },
      saturday: { open: '08:00', close: '20:00' },
      sunday: { open: '08:00', close: '20:00' }
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    city: 'riyadh',
    cityName: 'riyadh',
    cityArabicName: 'الرياض',
    place_id: 'mock-place-id-1',
    vicinity: 'الرياض، حي العليا',
    formatted_phone_number: '+966 54 365 4700',
    user_ratings_total: 89,
    types: ['moving_company'],
    opening_hours: {
      open_now: true
    }
  },
  {
    _id: 'mock-company-2',
    name: 'مكتب الرياض السريع لـنقل العفش',
    description: 'نقدم خدمات نقل العفش في الرياض بأعلى جودة وأفضل الأسعار. خبرة أكثر من 7 سنوات في المجال.',
    address: 'الرياض، حي الروضة',
    phone: '+966 54 365 4700',
    website: 'https://example-2.com',
    rating: 4.8,
    review_count: 156,
    services: ['furniture-moving-company', 'furniture-packing', 'furniture-storage'],
    photos: [
      `/images/placeholder-business.jpg`,
      `/images/placeholder-business.jpg`
    ],
    hours: {
      monday: { open: '08:00', close: '20:00' },
      tuesday: { open: '08:00', close: '20:00' },
      wednesday: { open: '08:00', close: '20:00' },
      thursday: { open: '08:00', close: '20:00' },
      friday: { open: '13:00', close: '20:00' },
      saturday: { open: '08:00', close: '20:00' },
      sunday: { open: '08:00', close: '20:00' }
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    city: 'riyadh',
    cityName: 'riyadh',
    cityArabicName: 'الرياض',
    place_id: 'mock-place-id-2',
    vicinity: 'الرياض، حي الروضة',
    formatted_phone_number: '+966 54 365 4700',
    user_ratings_total: 156,
    types: ['moving_company', 'storage'],
    opening_hours: {
      open_now: true
    }
  },
  
  // Jeddah Companies
  {
    _id: 'mock-company-3',
    name: 'شركة جدة المتميزة لـنقل العفش',
    description: 'نقدم خدمات نقل العفش في جدة بأعلى جودة وأفضل الأسعار. خبرة أكثر من 5 سنوات في المجال.',
    address: 'جدة، حي الروضة',
    phone: '+966 54 365 4700',
    website: 'https://example-3.com',
    rating: 4.6,
    review_count: 132,
    services: ['furniture-moving-company', 'furniture-assembly', 'furniture-packing'],
    photos: [
      `/images/placeholder-business.jpg`,
      `/images/placeholder-business.jpg`
    ],
    hours: {
      monday: { open: '08:00', close: '20:00' },
      tuesday: { open: '08:00', close: '20:00' },
      wednesday: { open: '08:00', close: '20:00' },
      thursday: { open: '08:00', close: '20:00' },
      friday: { open: '13:00', close: '20:00' },
      saturday: { open: '08:00', close: '20:00' },
      sunday: { open: '08:00', close: '20:00' }
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    city: 'jeddah',
    cityName: 'jeddah',
    cityArabicName: 'جدة',
    place_id: 'mock-place-id-3',
    vicinity: 'جدة، حي الروضة',
    formatted_phone_number: '+966 54 365 4700',
    user_ratings_total: 132,
    types: ['moving_company', 'furniture_store'],
    opening_hours: {
      open_now: true
    }
  },
  {
    _id: 'mock-company-4',
    name: 'مؤسسة جدة الرائدة لـنقل العفش',
    description: 'نقدم خدمات نقل العفش في جدة بأعلى جودة وأفضل الأسعار. خبرة أكثر من 6 سنوات في المجال.',
    address: 'جدة، حي الفيصلية',
    phone: '+966 54 365 4700',
    website: 'https://example-4.com',
    rating: 4.5,
    review_count: 95,
    services: ['furniture-moving-company', 'house-moving'],
    photos: [
      `/images/placeholder-business.jpg`,
      `/images/placeholder-business.jpg`
    ],
    hours: {
      monday: { open: '08:00', close: '20:00' },
      tuesday: { open: '08:00', close: '20:00' },
      wednesday: { open: '08:00', close: '20:00' },
      thursday: { open: '08:00', close: '20:00' },
      friday: { open: '13:00', close: '20:00' },
      saturday: { open: '08:00', close: '20:00' },
      sunday: { open: '08:00', close: '20:00' }
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    city: 'jeddah',
    cityName: 'jeddah',
    cityArabicName: 'جدة',
    place_id: 'mock-place-id-4',
    vicinity: 'جدة، حي الفيصلية',
    formatted_phone_number: '+966 54 365 4700',
    user_ratings_total: 95,
    types: ['moving_company'],
    opening_hours: {
      open_now: true
    }
  },
  
  // Dammam Companies
  {
    _id: 'mock-company-5',
    name: 'شركة الدمام المتميزة لـنقل العفش',
    description: 'نقدم خدمات نقل العفش في الدمام بأعلى جودة وأفضل الأسعار. خبرة أكثر من 5 سنوات في المجال.',
    address: 'الدمام، حي الشاطئ',
    phone: '+966 54 365 4700',
    website: 'https://example-5.com',
    rating: 4.7,
    review_count: 118,
    services: ['furniture-moving-company', 'furniture-assembly', 'furniture-packing'],
    photos: [
      `/images/placeholder-business.jpg`,
      `/images/placeholder-business.jpg`
    ],
    hours: {
      monday: { open: '08:00', close: '20:00' },
      tuesday: { open: '08:00', close: '20:00' },
      wednesday: { open: '08:00', close: '20:00' },
      thursday: { open: '08:00', close: '20:00' },
      friday: { open: '13:00', close: '20:00' },
      saturday: { open: '08:00', close: '20:00' },
      sunday: { open: '08:00', close: '20:00' }
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    city: 'dammam',
    cityName: 'dammam',
    cityArabicName: 'الدمام',
    place_id: 'mock-place-id-5',
    vicinity: 'الدمام، حي الشاطئ',
    formatted_phone_number: '+966 54 365 4700',
    user_ratings_total: 118,
    types: ['moving_company', 'furniture_store'],
    opening_hours: {
      open_now: true
    }
  },
  
  // Makkah Companies
  {
    _id: 'mock-company-6',
    name: 'شركة مكة المتميزة لـنقل العفش',
    description: 'نقدم خدمات نقل العفش في مكة بأعلى جودة وأفضل الأسعار. خبرة أكثر من 5 سنوات في المجال.',
    address: 'مكة، حي العزيزية',
    phone: '+966 54 365 4700',
    website: 'https://example-6.com',
    rating: 4.4,
    review_count: 105,
    services: ['furniture-moving-company', 'furniture-assembly', 'furniture-packing'],
    photos: [
      `/images/placeholder-business.jpg`,
      `/images/placeholder-business.jpg`
    ],
    hours: {
      monday: { open: '08:00', close: '20:00' },
      tuesday: { open: '08:00', close: '20:00' },
      wednesday: { open: '08:00', close: '20:00' },
      thursday: { open: '08:00', close: '20:00' },
      friday: { open: '13:00', close: '20:00' },
      saturday: { open: '08:00', close: '20:00' },
      sunday: { open: '08:00', close: '20:00' }
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    city: 'makkah',
    cityName: 'makkah',
    cityArabicName: 'مكة المكرمة',
    place_id: 'mock-place-id-6',
    vicinity: 'مكة، حي العزيزية',
    formatted_phone_number: '+966 54 365 4700',
    user_ratings_total: 105,
    types: ['moving_company', 'furniture_store'],
    opening_hours: {
      open_now: true
    }
  },
  
  // Madinah Companies
  {
    _id: 'mock-company-7',
    name: 'شركة المدينة المتميزة لـنقل العفش',
    description: 'نقدم خدمات نقل العفش في المدينة المنورة بأعلى جودة وأفضل الأسعار. خبرة أكثر من 5 سنوات في المجال.',
    address: 'المدينة المنورة، حي العوالي',
    phone: '+966 54 365 4700',
    website: 'https://example-7.com',
    rating: 4.6,
    review_count: 98,
    services: ['furniture-moving-company', 'furniture-assembly', 'furniture-packing'],
    photos: [
      `/images/placeholder-business.jpg`,
      `/images/placeholder-business.jpg`
    ],
    hours: {
      monday: { open: '08:00', close: '20:00' },
      tuesday: { open: '08:00', close: '20:00' },
      wednesday: { open: '08:00', close: '20:00' },
      thursday: { open: '08:00', close: '20:00' },
      friday: { open: '13:00', close: '20:00' },
      saturday: { open: '08:00', close: '20:00' },
      sunday: { open: '08:00', close: '20:00' }
    },
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    city: 'madinah',
    cityName: 'madinah',
    cityArabicName: 'المدينة المنورة',
    place_id: 'mock-place-id-7',
    vicinity: 'المدينة المنورة، حي العوالي',
    formatted_phone_number: '+966 54 365 4700',
    user_ratings_total: 98,
    types: ['moving_company', 'furniture_store'],
    opening_hours: {
      open_now: true
    }
  }
];

export async function GET(request: NextRequest) {
  try {
    // Get query parameters
    const searchParams = request.nextUrl.searchParams;
    const citySlug = searchParams.get('citySlug') || '';
    const serviceSlug = searchParams.get('serviceSlug') || '';
    const limit = parseInt(searchParams.get('limit') || '10');
    
    // Filter companies based on citySlug and serviceSlug
    let filteredResults = mockPlacesData;
    
    // Filter by city if provided
    if (citySlug) {
      filteredResults = filteredResults.filter(company => 
        company.city === citySlug || company.cityName === citySlug
      );
    }
    
    // Filter by service if provided
    if (serviceSlug) {
      filteredResults = filteredResults.filter(company => 
        company.services && company.services.includes(serviceSlug)
      );
    }
    
    // Return filtered results
    return NextResponse.json({
      results: filteredResults.slice(0, limit),
      source: 'mock'
    });
  } catch (error) {
    console.error('Error in places API route:', error);
    return NextResponse.json(
      { error: 'Failed to fetch places', results: [] },
      { status: 500 }
    );
  }
}
