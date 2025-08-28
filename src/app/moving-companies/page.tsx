import { Metadata } from 'next';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import ClientMovingCompaniesWrapper from '@/components/companies/ClientMovingCompaniesWrapper';

// Generate metadata for the page
export const metadata: Metadata = {
  title: 'شركات نقل العفش في المملكة العربية السعودية | Saudi Moving',
  description: 'قائمة بأفضل شركات نقل العفش في جميع مدن المملكة مع التقييمات ومعلومات التواصل',
};

// Get mock moving companies data
async function getMockMovingCompanies() {
  // In a real app, this would fetch from an API or database
  return [
    {
      id: '1',
      name: 'شركة النقل السريع',
      location: 'الرياض',
      rating: 4.8,
      imageUrl: '/images/placeholder-company.jpg',
      services: ['فك وتركيب', 'تغليف', 'نقل دولي'],
      contactNumber: '+966 54 365 4700'
    },
    {
      id: '2',
      name: 'شركة البيت الآمن',
      location: 'جدة',
      rating: 4.5,
      imageUrl: '/images/placeholder-company.jpg',
      services: ['فك وتركيب', 'تغليف', 'تخزين'],
      contactNumber: '+966 54 365 4700'
    },
    {
      id: '3',
      name: 'الشركة الوطنية للنقل',
      location: 'الدمام',
      rating: 4.3,
      imageUrl: '/images/placeholder-company.jpg',
      services: ['فك وتركيب', 'تغليف', 'نقل داخلي'],
      contactNumber: '+966 54 365 4700'
    },
    {
      id: '4',
      name: 'مؤسسة النقل المتميز',
      location: 'مكة المكرمة',
      rating: 4.6,
      imageUrl: '/images/placeholder-company.jpg',
      services: ['فك وتركيب', 'تغليف', 'خدمات التنظيف'],
      contactNumber: '+966 54 365 4700'
    },
    {
      id: '5',
      name: 'شركة النقل الاحترافي',
      location: 'المدينة المنورة',
      rating: 4.7,
      imageUrl: '/images/placeholder-company.jpg',
      services: ['فك وتركيب', 'تغليف', 'تأمين ضد الكسر'],
      contactNumber: '+966 54 365 4700'
    },
    {
      id: '6',
      name: 'مؤسسة الخدمات اللوجستية',
      location: 'الرياض',
      rating: 4.2,
      imageUrl: '/images/placeholder-company.jpg',
      services: ['فك وتركيب', 'تغليف', 'خدمات متكاملة'],
      contactNumber: '+966 54 365 4700'
    },
  ];
}

// Main page component
export default async function MovingCompaniesPage() {
  const companies = await getMockMovingCompanies();
  
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'شركات نقل العفش', href: '/moving-companies', current: true },
  ];
  
  return (
    <MainLayout>
      <div className="container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />
        
        {/* Page Header */}
        <div className="py-8">
          <h1 className="text-3xl font-bold text-primary mb-4">
            شركات نقل العفش في المملكة العربية السعودية
          </h1>
          <p className="text-gray-600 mb-8">
            تصفح قائمة أفضل شركات نقل العفش في جميع مدن المملكة مع التقييمات ومعلومات التواصل
          </p>
        </div>
        
        {/* Companies Display */}
        <ClientMovingCompaniesWrapper companies={companies} />
        
        {/* SEO Content */}
        <div className="mt-12 bg-gray-50 p-6 rounded-lg">
          <h2 className="text-xl font-bold text-primary mb-4">
            دليل شركات نقل العفش في المملكة العربية السعودية
          </h2>
          <p className="text-gray-700 mb-4">
            يوفر موقع Saudi Moving دليلاً شاملاً لأفضل شركات نقل العفش في جميع مدن المملكة العربية السعودية. 
            سواء كنت تبحث عن شركة نقل عفش في الرياض، جدة، مكة المكرمة، المدينة المنورة، الدمام أو أي مدينة أخرى، 
            ستجد هنا قائمة بأفضل الشركات المتخصصة في خدمات نقل وتخزين الأثاث.
          </p>
          <p className="text-gray-700">
            تشمل خدمات شركات نقل العفش في المملكة: فك وتركيب الأثاث، التغليف الاحترافي، النقل الآمن، 
            التخزين، الشحن الدولي، وغيرها من الخدمات المتكاملة. يمكنك الاطلاع على تقييمات العملاء السابقين 
            ومقارنة الأسعار والخدمات للحصول على أفضل خيار يناسب احتياجاتك.
          </p>
        </div>
      </div>
    </MainLayout>
  );
}
