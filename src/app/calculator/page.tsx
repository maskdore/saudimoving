import { Metadata } from 'next';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import CalculatorForm from './CalculatorForm';

// Generate metadata for the page
export const metadata: Metadata = {
  title: 'حاسبة تكلفة نقل العفش | Saudi Moving',
  description: 'احسب تكلفة نقل العفش بسهولة باستخدام حاسبة التكلفة من Saudi Moving',
};

// Main page component
export default function CalculatorPage() {
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'حاسبة التكلفة', href: '/calculator', current: true },
  ];
  
  return (
    <MainLayout>
      <div className="container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />
        
        {/* Page Header */}
        <div className="py-8">
          <h1 className="text-3xl font-bold text-primary mb-4">
            حاسبة تكلفة نقل العفش
          </h1>
          <p className="text-gray-800 mb-8">
            استخدم حاسبة التكلفة لتقدير تكلفة نقل العفش بناءً على المسافة وحجم الأثاث
          </p>
        </div>
        
        {/* Calculator Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <CalculatorForm />
          </div>
          
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="text-xl font-bold text-primary mb-4">نصائح لتقليل تكلفة النقل</h2>
              
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary ml-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-800">قم بتخفيف الأثاث غير الضروري قبل النقل</span>
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary ml-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-800">قارن بين أسعار عدة شركات نقل عفش</span>
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary ml-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-800">اختر يوم عمل للنقل بدلاً من عطلة نهاية الأسبوع</span>
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary ml-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-800">قم بفك الأثاث بنفسك إذا كنت قادراً على ذلك</span>
                </li>
                <li className="flex items-start">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-secondary ml-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-800">احجز خدمة النقل قبل موعد النقل بفترة كافية</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Additional Information */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-primary mb-6">معلومات إضافية عن تكلفة نقل العفش</h2>
          
          <div className="prose max-w-none">
            <p>
              تختلف تكلفة نقل العفش في المملكة العربية السعودية حسب عدة عوامل، منها:
            </p>
            
            <ul>
              <li>
                <strong>حجم الأثاث:</strong> كلما زاد حجم الأثاث، زادت التكلفة. يتم حساب التكلفة عادة بناءً على عدد الغرف أو حجم الشاحنة المطلوبة.
              </li>
              <li>
                <strong>المسافة:</strong> تزداد التكلفة مع زيادة المسافة بين المكان القديم والجديد.
              </li>
              <li>
                <strong>الخدمات الإضافية:</strong> مثل الفك والتركيب والتغليف والتنظيف، تزيد من التكلفة الإجمالية.
              </li>
              <li>
                <strong>الطابق:</strong> إذا كان المنزل في طابق مرتفع بدون مصعد، فقد تزداد التكلفة.
              </li>
              <li>
                <strong>وقت النقل:</strong> قد تكون التكلفة أعلى خلال أوقات الذروة مثل نهاية الشهر أو العطلات.
              </li>
            </ul>
            
            <p>
              تقدم حاسبة التكلفة تقديراً تقريبياً للتكلفة بناءً على المعلومات التي تدخلها. للحصول على تقدير دقيق، ننصح بالتواصل مع شركات نقل العفش مباشرة.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
