import { Metadata } from 'next';
import Image from 'next/image';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

// Generate metadata for the page
export const metadata: Metadata = {
  title: 'عن Saudi Moving | دليل شركات نقل العفش في المملكة العربية السعودية',
  description: 'تعرف على Saudi Moving، الدليل الشامل لشركات نقل العفش في جميع مدن المملكة العربية السعودية',
};

// Main page component
export default function AboutPage() {
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'عن الموقع', href: '/about', current: true },
  ];
  
  return (
    <MainLayout>
      <div className="container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />
        
        {/* Page Header */}
        <div className="py-8">
          <h1 className="text-3xl font-bold text-primary mb-4">
            عن Saudi Moving
          </h1>
          <p className="text-gray-600 mb-8">
            دليل شامل لشركات نقل العفش في جميع مدن المملكة العربية السعودية
          </p>
        </div>
        
        {/* About Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
          <div>
            <div className="prose max-w-none">
              <p>
                Saudi Moving هو دليل شامل لشركات نقل العفش في جميع مدن المملكة العربية السعودية. نهدف إلى توفير تجربة سهلة وموثوقة للعملاء للعثور على أفضل شركات نقل العفش في مدينتهم.
              </p>
              
              <p>
                تأسس موقع Saudi Moving في عام 2025 بهدف سد الفجوة بين العملاء وشركات نقل العفش في المملكة العربية السعودية. نحن نؤمن بأن عملية نقل العفش يجب أن تكون سهلة وخالية من التوتر، ولذلك نعمل على توفير جميع المعلومات التي يحتاجها العملاء لاتخاذ قرار مستنير.
              </p>
              
              <p>
                نقدم معلومات مفصلة عن كل شركة، بما في ذلك التقييمات والأسعار والخدمات المقدمة، لمساعدتك في اختيار الشركة المناسبة لاحتياجاتك.
              </p>
            </div>
          </div>
          
          <div className="relative h-64 md:h-80">
            <Image
              src="/saudimoving_hero.jpg"
              alt="About Saudi Moving"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        </div>
        
        {/* Mission and Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-primary mb-4">رؤيتنا</h2>
            <p className="text-gray-600">
              أن نكون المنصة الرائدة في المملكة العربية السعودية لربط العملاء بأفضل شركات نقل العفش، وتوفير تجربة سهلة وموثوقة للجميع.
            </p>
          </div>
          
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-primary mb-4">مهمتنا</h2>
            <p className="text-gray-600">
              توفير دليل شامل وموثوق لشركات نقل العفش في جميع مدن المملكة العربية السعودية، ومساعدة العملاء في اتخاذ قرارات مستنيرة بناءً على معلومات دقيقة وتقييمات حقيقية.
            </p>
          </div>
        </div>
        
        {/* Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-6">ما يميزنا</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card p-6 text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">تغطية شاملة</h3>
              <p className="text-gray-600">
                نغطي جميع مدن المملكة العربية السعودية وجميع خدمات نقل العفش المتوفرة
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">معلومات موثوقة</h3>
              <p className="text-gray-600">
                نقدم معلومات دقيقة وموثوقة عن شركات نقل العفش بناءً على تقييمات العملاء الحقيقية
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">أدوات مساعدة</h3>
              <p className="text-gray-600">
                نوفر أدوات مساعدة مثل حاسبة التكلفة لمساعدتك في تقدير تكلفة نقل العفش
              </p>
            </div>
          </div>
        </div>
        
        {/* Contact Info */}
        <div className="card p-6">
          <h2 className="text-2xl font-bold text-primary mb-4">تواصل معنا</h2>
          
          <p className="text-gray-600 mb-4">
            إذا كان لديك أي استفسار أو اقتراح، يمكنك التواصل معنا من خلال:
          </p>
          
          <ul className="space-y-2">
            <li className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>info@saudimoving.com</span>
            </li>
            <li className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>+966 12 345 6789</span>
            </li>
            <li className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>الرياض، المملكة العربية السعودية</span>
            </li>
          </ul>
        </div>
      </div>
    </MainLayout>
  );
}
