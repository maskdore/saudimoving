import { Metadata } from 'next';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { getMockCities } from '@/lib/mock-data';

// Generate metadata for the page
export const metadata: Metadata = {
  title: 'قائمة مدن المملكة العربية السعودية | Saudi Moving',
  description: 'تصفح جميع مدن المملكة العربية السعودية واختر المدينة التي تبحث عن خدمات نقل العفش فيها',
};

// Get all cities from the database
async function getCities() {
  try {
    // Use mock data directly
    const cities = getMockCities();
    return cities;
  } catch (error) {
    console.error('Error fetching cities:', error);
    return [];
  }
}

// Main page component
export default async function CitiesPage() {
  const cities = await getCities();
  
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'المدن', href: '/cities', current: true },
  ];

  // Group cities by first letter for better organization
  const citiesByFirstLetter: Record<string, any[]> = {};
  
  cities.forEach((city: any) => {
    const firstLetter = city.arabicName.charAt(0);
    if (!citiesByFirstLetter[firstLetter]) {
      citiesByFirstLetter[firstLetter] = [];
    }
    citiesByFirstLetter[firstLetter].push(city);
  });

  // Sort letter keys
  const sortedLetters = Object.keys(citiesByFirstLetter).sort();
  
  return (
    <MainLayout>
      <div className="container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />
        
        {/* Page Header */}
        <div className="py-8">
          <h1 className="text-3xl font-bold text-primary mb-4">
            قائمة مدن المملكة العربية السعودية
          </h1>
          <p className="text-gray-600 mb-8">
            تصفح جميع مدن المملكة العربية السعودية واختر المدينة التي تبحث عن خدمات نقل العفش فيها
          </p>
        </div>

        {/* Featured Cities */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-6">
            المدن الرئيسية
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {['riyadh', 'jeddah', 'makkah', 'madinah', 'dammam'].map((citySlug, index) => {
              const cityNames = ['الرياض', 'جدة', 'مكة المكرمة', 'المدينة المنورة', 'الدمام'];
              return (
                <Link
                  key={citySlug}
                  href={`/${citySlug}`}
                  className="card p-6 text-center hover:shadow-md transition-shadow flex flex-col items-center justify-center"
                >
                  <div className="text-accent text-3xl mb-2">
                    <i className="fas fa-city"></i>
                  </div>
                  <h3 className="font-bold text-primary text-lg">{cityNames[index]}</h3>
                  <p className="text-sm text-gray-600">معلومات وخدمات نقل العفش</p>
                </Link>
              );
            })}
          </div>
        </div>
        
        {/* Alphabetical City List */}
        <div>
          <h2 className="text-2xl font-bold text-primary mb-6">
            جميع المدن
          </h2>
          
          {/* Alphabet Navigation */}
          <div className="flex flex-wrap gap-2 mb-8 sticky top-20 bg-white py-4 z-10">
            {sortedLetters.map(letter => (
              <a 
                key={letter} 
                href={`#letter-${letter}`}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-primary hover:text-white transition-colors"
              >
                {letter}
              </a>
            ))}
          </div>
          
          {/* Cities List By Letter */}
          {sortedLetters.map(letter => (
            <div key={letter} id={`letter-${letter}`} className="mb-10">
              <h3 className="text-xl font-bold text-primary border-r-4 border-primary pr-3 mb-4">
                {letter}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {citiesByFirstLetter[letter].map((city: any) => (
                  <Link
                    key={city.englishSlug}
                    href={`/${city.englishSlug}`}
                    className="p-3 border rounded-lg hover:border-primary hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-semibold text-primary hover:text-accent transition-colors">
                      {city.arabicName}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* SEO Content */}
        <div className="mt-12 bg-gray-50 p-6 rounded-lg">
          <h2 className="text-xl font-bold text-primary mb-4">
            خدمات نقل العفش في مدن المملكة
          </h2>
          <p className="text-gray-700 mb-4">
            يوفر موقع Saudi Moving دليلاً شاملاً لجميع مدن المملكة العربية السعودية التي تتوفر فيها خدمات نقل العفش. 
            يمكنك من خلال موقعنا العثور على أفضل شركات نقل العفش في المدينة التي تقيم فيها أو تنوي الانتقال إليها، 
            مع إمكانية الاطلاع على تقييمات الخدمة ومقارنة الأسعار.
          </p>
          <p className="text-gray-700">
            نهدف من خلال هذا الدليل إلى تسهيل عملية البحث عن شركات نقل العفش الموثوقة في جميع أنحاء المملكة، 
            سواء كنت تبحث عن خدمات النقل في المدن الكبرى مثل الرياض وجدة ومكة المكرمة والدمام، 
            أو في المدن الصغيرة والمناطق النائية. اختر المدينة التي تهمك من القائمة أعلاه 
            لمعرفة المزيد عن خدمات نقل العفش المتوفرة فيها.
          </p>
        </div>
      </div>
    </MainLayout>
  );
} 