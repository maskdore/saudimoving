import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import MovingCompaniesDisplay from '@/components/companies/MovingCompaniesDisplay';

// Revalidate page every 15 minutes
export const revalidate = 900;

// Fetch companies data from API
async function getCompanies(city?: string) {
  try {
    const url = city 
      ? `${process.env.NEXT_PUBLIC_SITE_URL}/api/moving-companies?city=${encodeURIComponent(city)}`
      : `${process.env.NEXT_PUBLIC_SITE_URL}/api/moving-companies`;
    
    const res = await fetch(url, { next: { revalidate } });
    
    if (!res.ok) {
      throw new Error(`Failed to fetch data: ${res.status}`);
    }
    
    return res.json();
  } catch (error) {
    console.error('Error fetching companies:', error);
    return {
      cities: [],
      companies: [],
      statistics: { totalCompanies: 0, averageRating: 0, totalReviews: 0 },
    };
  }
}

// Loading component
function LoadingCompanies() {
  return (
    <div className="py-8 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-3/4 mx-auto mb-6"></div>
      <div className="h-12 bg-gray-200 rounded mb-6"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-80 bg-gray-200 rounded"></div>
        ))}
      </div>
    </div>
  );
}

// Main page component
export default async function MovingCompaniesPage({
  searchParams,
}: {
  searchParams: { city?: string };
}) {
  const { city } = searchParams;
  const data = await getCompanies(city);
  
  // If data for a specific city was requested but not found
  if (city && !data.companies?.length) {
    return notFound();
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Suspense fallback={<LoadingCompanies />}>
        <MovingCompaniesDisplay
          cities={data.cities || []}
          selectedCity={city || ''}
          companies={data.companies || []}
          statistics={data.statistics || { totalCompanies: 0, averageRating: 0, totalReviews: 0 }}
        />
      </Suspense>
      
      <div className="mt-12 py-6 border-t border-gray-200">
        <p className="text-sm text-gray-500 text-center">
          Company data is refreshed automatically from our database every 15 minutes.
          Company listings are randomized on each page load to ensure fair visibility.
        </p>
      </div>
    </div>
  );
} 