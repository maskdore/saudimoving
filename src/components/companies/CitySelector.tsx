'use client';

interface CitySelectorProps {
  selectedCity: string;
  onCityChange: (city: string) => void;
}

export default function CitySelector({ selectedCity, onCityChange }: CitySelectorProps) {
  const popularCities = [
    { value: 'all', label: 'جميع المدن' },
    { value: 'riyadh', label: 'الرياض' },
    { value: 'jeddah', label: 'جدة' },
    { value: 'makkah', label: 'مكة المكرمة' },
    { value: 'madinah', label: 'المدينة المنورة' },
    { value: 'dammam', label: 'الدمام' },
    { value: 'khobar', label: 'الخبر' },
    { value: 'taif', label: 'الطائف' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 border">
      <h3 className="text-lg font-semibold text-primary mb-3">تصفية حسب المدينة</h3>
      
      <div className="flex flex-wrap gap-2">
        {popularCities.map(city => (
          <button
            key={city.value}
            onClick={() => onCityChange(city.value)}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              selectedCity === city.value
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {city.label}
          </button>
        ))}
      </div>
    </div>
  );
} 