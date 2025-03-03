import { useState } from 'react';
import CompanyCard from './CompanyCard';
import StatisticsSummary from './StatisticsSummary';
import CitySelector from './CitySelector';

type Company = {
  name: string;
  description: string;
  imageUrl: string;
  services: string[];
  rating: number;
  reviewCount: number;
  phone: string;
  whatsapp: string;
  googleMapLink: string;
  slug: string;
};

type Statistics = {
  totalCompanies: number;
  averageRating: number;
  totalReviews: number;
};

type MovingCompaniesDisplayProps = {
  cities: string[];
  selectedCity: string;
  companies: Company[];
  statistics: Statistics;
};

type Tab = 'details' | 'summary';

export default function MovingCompaniesDisplay({
  cities,
  selectedCity,
  companies,
  statistics,
}: MovingCompaniesDisplayProps) {
  const [activeTab, setActiveTab] = useState<Tab>('details');

  if (!selectedCity) {
    return (
      <div className="py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          شركات نقل الأثاث في المملكة العربية السعودية
        </h2>
        <CitySelector cities={cities} selectedCity={selectedCity} />
        <div className="text-center p-8 bg-gray-50 rounded-lg">
          <p className="text-gray-600">الرجاء اختيار مدينة لعرض شركات النقل المتاحة.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        شركات نقل الأثاث في {selectedCity}
      </h2>
      
      <CitySelector cities={cities} selectedCity={selectedCity} />
      
      {/* Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <div className="flex space-x-8">
          <button
            onClick={() => setActiveTab('details')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'details'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            تفاصيل الشركات
          </button>
          <button
            onClick={() => setActiveTab('summary')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'summary'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            ملخص الإحصائيات
          </button>
        </div>
      </div>
      
      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'details' && (
          <>
            {companies && companies.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {companies.map((company, index) => (
                  <CompanyCard key={`${company.slug}-${index}`} {...company} />
                ))}
              </div>
            ) : (
              <div className="text-center p-8 bg-gray-50 rounded-lg">
                <p className="text-red-600 font-bold mb-2">لا توجد شركات نقل متاحة حاليًا لهذه المدينة</p>
                <p className="text-gray-600">نحن نعمل على إضافة المزيد من شركات النقل قريبًا.</p>
                <p className="text-gray-600 mt-2">جرب اختيار مدينة أخرى أو العودة لاحقًا.</p>
                <div className="mt-4 p-4 bg-blue-50 rounded-lg inline-block">
                  <p className="text-blue-700">إذا كنت تمتلك شركة نقل وترغب في إضافتها، يرجى التواصل معنا.</p>
                </div>
              </div>
            )}
          </>
        )}
        
        {activeTab === 'summary' && (
          <StatisticsSummary cityName={selectedCity} statistics={statistics} />
        )}
      </div>
    </div>
  );
} 