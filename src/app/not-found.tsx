import Link from 'next/link';
import MainLayout from '@/components/layout/MainLayout';

export default function NotFound() {
  return (
    <MainLayout>
      <div className="container py-16 text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-bold text-gray-700 mb-8">الصفحة غير موجودة</h2>
        
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها أو حذفها.
        </p>
        
        <div className="space-y-4">
          <Link href="/" className="btn btn-primary">
            العودة إلى الصفحة الرئيسية
          </Link>
          
          <div className="mt-8">
            <p className="text-gray-500">
              يمكنك البحث عن شركات نقل العفش في المدن التالية:
            </p>
            
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              <Link href="/riyadh/furniture-moving-company" className="text-secondary hover:underline">
                الرياض
              </Link>
              <Link href="/jeddah/furniture-moving-company" className="text-secondary hover:underline">
                جدة
              </Link>
              <Link href="/makkah/furniture-moving-company" className="text-secondary hover:underline">
                مكة المكرمة
              </Link>
              <Link href="/madinah/furniture-moving-company" className="text-secondary hover:underline">
                المدينة المنورة
              </Link>
              <Link href="/dammam/furniture-moving-company" className="text-secondary hover:underline">
                الدمام
              </Link>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
