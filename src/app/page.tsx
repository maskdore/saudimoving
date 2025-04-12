import Image from 'next/image';
import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';
import SearchForm from '@/components/ui/SearchForm';

// This helps Next.js understand how to statically generate this page
export function generateStaticParams() {
  return [];
}

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative bg-primary text-white">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/saudimoving_hero.jpg"
            alt="سعودي موفينج Hero"
            fill
            sizes="100vw"
            className="object-cover opacity-20"
            priority
          />
        </div>
        
        <div className="container relative z-10 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                دليل شركات نقل العفش في المملكة العربية السعودية
              </h1>
              <p className="text-lg mb-8">
                ابحث عن أفضل شركات نقل العفش في جميع مدن المملكة مع التقييمات والأسعار
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/cities" className="btn btn-accent">
                  تصفح المدن
                </Link>
                <Link href="/services" className="btn btn-secondary">
                  تصفح الخدمات
                </Link>
              </div>
            </div>
            
            <div>
              <SearchForm className="md:mr-8" />
            </div>
          </div>
        </div>
      </section>
      
      {/* Popular Cities Section */}
      <section className="py-12 bg-gray-50">
        <div className="container">
          <h2 className="text-2xl font-bold text-primary mb-8 text-center">المدن الأكثر بحثاً</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {['riyadh', 'jeddah', 'makkah', 'madinah', 'dammam'].map((citySlug, index) => {
              const cityNames = ['الرياض', 'جدة', 'مكة المكرمة', 'المدينة المنورة', 'الدمام'];
              return (
                <Link
                  key={citySlug}
                  href={`/${citySlug}`}
                  className="card p-4 text-center hover:shadow-md transition-shadow"
                >
                  <h3 className="font-bold text-primary">{cityNames[index]}</h3>
                  <p className="text-sm text-gray-600">معلومات وخدمات نقل العفش</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-12">
        <div className="container">
          <h2 className="text-2xl font-bold text-primary mb-8 text-center">لماذا تختار سعودي موفينج؟</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-6 text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">سهولة البحث</h3>
              <p className="text-gray-600">
                ابحث عن شركات نقل العفش في أي مدينة بالمملكة بسهولة وسرعة
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">تقييمات حقيقية</h3>
              <p className="text-gray-600">
                اطلع على تقييمات العملاء الحقيقية لشركات نقل العفش
              </p>
            </div>
            
            <div className="card p-6 text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">حاسبة التكلفة</h3>
              <p className="text-gray-600">
                احسب تكلفة نقل العفش بسهولة باستخدام حاسبة التكلفة
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* About Section */}
      <section className="py-12 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">عن سعودي موفينج</h2>
              <p className="text-gray-600 mb-4">
                سعودي موفينج هو دليل شامل لشركات نقل العفش في جميع مدن المملكة العربية السعودية. نهدف إلى توفير تجربة سهلة وموثوقة للعملاء للعثور على أفضل شركات نقل العفش في مدينتهم.
              </p>
              <p className="text-gray-600 mb-4">
                نقدم معلومات مفصلة عن كل شركة، بما في ذلك التقييمات والأسعار والخدمات المقدمة، لمساعدتك في اتخاذ القرار المناسب.
              </p>
              <Link href="/about" className="btn btn-primary">
                اقرأ المزيد
              </Link>
            </div>
            
            <div className="relative h-64 md:h-80">
              <Image
                src="/saudimoving_hero.jpg"
                alt="عن سعودي موفينج"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover rounded-lg"
                priority
              />
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
