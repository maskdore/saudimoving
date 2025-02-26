import { Metadata } from 'next';
import MainLayout from '@/components/layout/MainLayout';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

// Generate metadata for the page
export const metadata: Metadata = {
  title: 'اتصل بنا | Saudi Moving',
  description: 'تواصل مع فريق Saudi Moving للاستفسارات والاقتراحات',
};

// Main page component
export default function ContactPage() {
  // Generate breadcrumb items
  const breadcrumbItems = [
    { name: 'الرئيسية', href: '/' },
    { name: 'اتصل بنا', href: '/contact', current: true },
  ];
  
  return (
    <MainLayout>
      <div className="container py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs items={breadcrumbItems} />
        
        {/* Page Header */}
        <div className="py-8">
          <h1 className="text-3xl font-bold text-primary mb-4">
            اتصل بنا
          </h1>
          <p className="text-gray-600 mb-8">
            نحن هنا للإجابة على استفساراتك ومساعدتك في العثور على أفضل شركات نقل العفش
          </p>
        </div>
        
        {/* Contact Form and Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="card p-6">
            <h2 className="text-xl font-bold text-primary mb-4">أرسل رسالة</h2>
            
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  الاسم
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="input w-full"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="input w-full"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  رقم الهاتف
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="input w-full"
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  الموضوع
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="input w-full"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  الرسالة
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="input w-full"
                  required
                ></textarea>
              </div>
              
              <div>
                <button type="submit" className="btn btn-primary w-full">
                  إرسال
                </button>
              </div>
            </form>
          </div>
          
          {/* Contact Info */}
          <div>
            <div className="card p-6 mb-6">
              <h2 className="text-xl font-bold text-primary mb-4">معلومات الاتصال</h2>
              
              <ul className="space-y-4">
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
            
            <div className="card p-6">
              <h2 className="text-xl font-bold text-primary mb-4">ساعات العمل</h2>
              
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span>الأحد - الخميس:</span>
                  <span>9:00 صباحاً - 5:00 مساءً</span>
                </li>
                <li className="flex justify-between">
                  <span>الجمعة:</span>
                  <span>مغلق</span>
                </li>
                <li className="flex justify-between">
                  <span>السبت:</span>
                  <span>10:00 صباحاً - 2:00 مساءً</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* FAQ Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-primary mb-6">الأسئلة الشائعة</h2>
          
          <div className="space-y-4">
            <div className="card p-4">
              <h3 className="font-bold text-primary mb-2">كيف يمكنني إضافة شركتي إلى الموقع؟</h3>
              <p className="text-gray-600">
                يمكنك إضافة شركتك من خلال زيارة صفحة "إضافة شركة" وملء النموذج المطلوب. سيقوم فريقنا بمراجعة المعلومات والتواصل معك في أقرب وقت ممكن.
              </p>
            </div>
            
            <div className="card p-4">
              <h3 className="font-bold text-primary mb-2">كم من الوقت يستغرق الرد على استفساراتي؟</h3>
              <p className="text-gray-600">
                نحن نسعى للرد على جميع الاستفسارات في غضون 24 ساعة خلال أيام العمل.
              </p>
            </div>
            
            <div className="card p-4">
              <h3 className="font-bold text-primary mb-2">هل يمكنني الإبلاغ عن شركة غير موثوقة؟</h3>
              <p className="text-gray-600">
                نعم، يمكنك الإبلاغ عن أي شركة غير موثوقة من خلال نموذج الاتصال أعلاه. يرجى تقديم جميع التفاصيل والأدلة المتاحة.
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
