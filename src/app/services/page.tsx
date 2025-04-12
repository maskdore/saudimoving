import { Metadata } from 'next';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { connectToDatabase } from '@/lib/db/mongodb';

// Generate metadata for the page
export const metadata: Metadata = {
  title: 'خدمات نقل العفش في المملكة العربية السعودية | Saudi Moving',
  description: 'تصفح جميع خدمات نقل العفش المتوفرة في المملكة العربية السعودية واختر الخدمة التي تبحث عنها',
};

// Get all services from the database
async function getServices() {
  try {
    const { db } = await connectToDatabase();
    
    const services = await db
      .collection('services')
      .find()
      .sort({ arabicName: 1 })
      .toArray();
    
    return services;
  } catch (error) {
    console.error('Error fetching services:', error);
    return [];
  }
}

// Main page component
export default async function ServicesPage() {
  const services = await getServices();
  
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'الخدمات', href: '/services', current: true },
  ];
  
  // Top 5 popular cities for linking
  const popularCities = [
    { slug: 'riyadh', name: 'الرياض' },
    { slug: 'jeddah', name: 'جدة' },
    { slug: 'makkah', name: 'مكة المكرمة' },
    { slug: 'madinah', name: 'المدينة المنورة' },
    { slug: 'dammam', name: 'الدمام' },
  ];
  
  return (
    <MainLayout>
      <div className="container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />
        
        {/* Page Header */}
        <div className="py-8">
          <h1 className="text-3xl font-bold text-primary mb-4">
            خدمات نقل العفش في المملكة العربية السعودية
          </h1>
          <p className="text-gray-600 mb-8">
            تصفح جميع خدمات نقل العفش المتوفرة في المملكة العربية السعودية واختر الخدمة التي تبحث عنها
          </p>
        </div>
        
        {/* Services List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service: any) => (
            <div key={service.englishSlug} className="card overflow-hidden">
              <div className="p-6">
                <h2 className="text-xl font-bold text-primary mb-4">
                  {service.arabicName}
                </h2>
                
                <p className="text-gray-600 mb-4">
                  ابحث عن أفضل شركات {service.arabicName} في مدن المملكة العربية السعودية
                </p>
                
                <h3 className="text-lg font-semibold text-primary mb-2">
                  المدن الشائعة:
                </h3>
                
                <ul className="space-y-2 mb-4">
                  {popularCities.map((city) => (
                    <li key={city.slug}>
                      <Link
                        href={`/${city.slug}/${service.englishSlug}`}
                        className="text-secondary hover:text-secondary-dark hover:underline"
                      >
                        {service.arabicName} في {city.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                
                <Link
                  href={`/cities?service=${service.englishSlug}`}
                  className="btn btn-primary w-full text-center"
                >
                  عرض جميع المدن
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        {/* Content Section */}
        <section className="py-12">
          <div className="prose max-w-none">
            <h2>خدمات نقل العفش في المملكة العربية السعودية</h2>
            
            <p>
              تقدم شركات نقل العفش في المملكة العربية السعودية مجموعة متنوعة من الخدمات لتلبية احتياجات العملاء المختلفة. تشمل هذه الخدمات:
            </p>
            
            <ul>
              <li>
                <strong>نقل العفش:</strong> نقل الأثاث والمقتنيات من مكان إلى آخر باستخدام سيارات مجهزة ومتخصصة.
              </li>
              <li>
                <strong>فك وتركيب الأثاث:</strong> فك قطع الأثاث الكبيرة مثل غرف النوم والمطابخ وإعادة تركيبها في المكان الجديد.
              </li>
              <li>
                <strong>تغليف الأثاث:</strong> تغليف الأثاث والمقتنيات بمواد عالية الجودة لحمايتها من الخدوش والكسر أثناء النقل.
              </li>
              <li>
                <strong>تخزين الأثاث:</strong> توفير مستودعات آمنة ومجهزة لتخزين الأثاث لفترات قصيرة أو طويلة.
              </li>
              <li>
                <strong>نقل الأجهزة الكهربائية:</strong> نقل الأجهزة الكهربائية مثل الثلاجات والغسالات والتلفزيونات بطريقة آمنة.
              </li>
            </ul>
            
            <h3>كيفية اختيار شركة نقل عفش مناسبة</h3>
            
            <p>
              عند اختيار شركة نقل عفش في المملكة العربية السعودية، هناك عدة عوامل يجب مراعاتها:
            </p>
            
            <ul>
              <li>سمعة الشركة وتقييمات العملاء السابقين</li>
              <li>الأسعار والعروض المقدمة</li>
              <li>الخدمات الإضافية مثل الفك والتركيب والتغليف</li>
              <li>توفر الضمانات على الخدمات المقدمة</li>
              <li>خبرة الشركة في مجال نقل العفش</li>
            </ul>
            
            <p>
              من خلال موقعنا، يمكنك البحث عن أفضل شركات نقل العفش في جميع مدن المملكة العربية السعودية، ومقارنة الأسعار والخدمات المقدمة، واختيار الشركة المناسبة لاحتياجاتك.
            </p>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
