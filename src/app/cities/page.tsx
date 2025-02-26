import { Metadata } from 'next';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { connectToDatabase } from '@/lib/db/mongodb';

// Generate metadata for the page
export const metadata: Metadata = {
  title: 'مدن المملكة العربية السعودية | Saudi Moving',
  description: 'تصفح جميع مدن المملكة العربية السعودية واختر المدينة التي تبحث فيها عن خدمات نقل العفش',
};

// Get all cities from the database
async function getCities() {
  try {
    const { db } = await connectToDatabase();
    
    const cities = await db
      .collection('cities')
      .find()
      .sort({ arabicName: 1 })
      .toArray();
    
    return cities;
  } catch (error) {
    console.error('Error fetching cities:', error);
    return [];
  }
}

// Main page component
export default async function CitiesPage() {
  const cities = await getCities();
  
  // Group cities by first letter
  const groupedCities: { [key: string]: any[] } = {};
  
  cities.forEach((city: any) => {
    const firstLetter = city.arabicName.charAt(0);
    if (!groupedCities[firstLetter]) {
      groupedCities[firstLetter] = [];
    }
    groupedCities[firstLetter].push(city);
  });
  
  // Sort letters alphabetically
  const sortedLetters = Object.keys(groupedCities).sort();
  
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'المدن', href: '/cities', current: true },
  ];
  
  return (
    <MainLayout>
      <div className="container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />
        
        {/* Page Header */}
        <div className="py-8">
          <h1 className="text-3xl font-bold text-primary mb-4">
            مدن المملكة العربية السعودية
          </h1>
          <p className="text-gray-600 mb-8">
            تصفح جميع مدن المملكة العربية السعودية واختر المدينة التي تبحث فيها عن خدمات نقل العفش
          </p>
        </div>
        
        {/* Cities List */}
        <div className="space-y-8">
          {sortedLetters.map((letter) => (
            <div key={letter} className="city-group">
              <h2 className="text-2xl font-bold text-primary mb-4 border-b border-gray-200 pb-2">
                {letter}
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {groupedCities[letter].map((city) => (
                  <Link
                    key={city.englishSlug}
                    href={`/${city.englishSlug}`}
                    className="card p-4 text-center hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-bold text-primary">{city.arabicName}</h3>
                    <p className="text-sm text-gray-600">معلومات وخدمات نقل العفش</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
