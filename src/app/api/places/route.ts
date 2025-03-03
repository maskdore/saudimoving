import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/database';

// Static mock places data
const mockPlacesData = [
  {
    _id: 'mock-company-0',
    name: 'شركة الرياض المتميزة لـنقل العفش',
    description: 'نقدم خدمات نقل العفش في الرياض بأعلى جودة وأفضل الأسعار. خبرة أكثر من 5 سنوات في المجال.',
    address: 'الرياض، حي النزهة',
    phone: '0512345678',
    website: 'https://example-0.com',
    rating: 4.5,
    review_count: 124,
    services: ['furniture-moving', 'packing'],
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
    updated_at: new Date().toISOString()
  },
  {
    _id: 'mock-company-1',
    name: 'مؤسسة الرياض الرائدة لـنقل العفش',
    description: 'نقدم خدمات نقل العفش في الرياض بأعلى جودة وأفضل الأسعار. خبرة أكثر من 6 سنوات في المجال.',
    address: 'الرياض، حي العليا',
    phone: '0523456789',
    website: 'https://example-1.com',
    rating: 4.7,
    review_count: 89,
    services: ['furniture-moving'],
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
    updated_at: new Date().toISOString()
  },
  {
    _id: 'mock-company-2',
    name: 'مكتب الرياض السريع لـنقل العفش',
    description: 'نقدم خدمات نقل العفش في الرياض بأعلى جودة وأفضل الأسعار. خبرة أكثر من 7 سنوات في المجال.',
    address: 'الرياض، حي الروضة',
    phone: '0534567890',
    website: 'https://example-2.com',
    rating: 4.8,
    review_count: 156,
    services: ['furniture-moving', 'packing', 'cleaning'],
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
    updated_at: new Date().toISOString()
  }
];

export async function GET(request: NextRequest) {
  try {
    // Get query parameters
    const searchParams = request.nextUrl.searchParams;
    const citySlug = searchParams.get('citySlug') || '';
    const serviceSlug = searchParams.get('serviceSlug') || '';
    const limit = parseInt(searchParams.get('limit') || '10');
    
    // Return static mock data
    return NextResponse.json({
      results: mockPlacesData.slice(0, limit),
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