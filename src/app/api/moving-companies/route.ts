import { NextResponse } from 'next/server';

// Mock data for moving companies
const mockCompanies = [
  {
    id: '1',
    name: 'شركة النقل السريع',
    location: 'الرياض',
    rating: 4.8,
    imageUrl: '/images/moving-companies/company1.jpg',
    services: ['نقل أثاث', 'فك وتركيب', 'تغليف'],
    contactNumber: '+966 54 365 4700',
    website: 'https://example.com'
  },
  {
    id: '2',
    name: 'مؤسسة النقل الآمن',
    location: 'جدة',
    rating: 4.6,
    imageUrl: '/images/moving-companies/company2.jpg',
    services: ['نقل أثاث', 'تخزين', 'تغليف'],
    contactNumber: '+966 54 365 4700'
  },
  // Add more mock companies as needed
];

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get('city');
    
    let filteredCompanies = [...mockCompanies];
    
    if (city && city !== 'all') {
      filteredCompanies = mockCompanies.filter(
        company => company.location.toLowerCase() === city.toLowerCase()
      );
    }
    
    return NextResponse.json({
      success: true,
      data: filteredCompanies
    });
  } catch (error) {
    console.error('Error fetching companies:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch companies' },
      { status: 500 }
    );
  }
} 