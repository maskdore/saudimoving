'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDownIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

interface SearchFormProps {
  initialCitySlug?: string;
  initialServiceSlug?: string;
  className?: string;
}

export default function SearchForm({
  initialCitySlug,
  initialServiceSlug,
  className = '',
}: SearchFormProps) {
  const router = useRouter();
  const [cities, setCities] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [selectedCity, setSelectedCity] = useState(initialCitySlug || '');
  const [selectedService, setSelectedService] = useState(initialServiceSlug || '');
  const [loading, setLoading] = useState(false);

  // Fetch cities and services on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch cities
        const citiesResponse = await fetch('/api/cities?limit=100');
        const citiesData = await citiesResponse.json();
        
        // Fetch services
        const servicesResponse = await fetch('/api/services?limit=100');
        const servicesData = await servicesResponse.json();
        
        // Asegurarnos de que todas las ciudades tengan el atributo arabicName
        const citiesWithArabicNames = (citiesData.cities || []).map(city => {
          // Si la ciudad no tiene nombre árabe, usamos un nombre traducido manualmente
          if (!city.arabicName) {
            // Lista de traducciones manuales para ciudades comunes
            const translations = {
              'Riyadh': 'الرياض',
              'Jeddah': 'جدة',
              'Makkah': 'مكة المكرمة',
              'Madinah': 'المدينة المنورة',
              'Dammam': 'الدمام',
              'Abha': 'أبها',
              'Tabuk': 'تبوك',
              'Khobar': 'الخبر',
              'Taif': 'الطائف',
              'Jubail': 'الجبيل'
              // Puedes agregar más traducciones según sea necesario
            };
            
            // Usar la traducción o el nombre en inglés como último recurso
            return { 
              ...city, 
              arabicName: translations[city.englishName] || city.englishName 
            };
          }
          return city;
        });
        
        setCities(citiesWithArabicNames);
        setServices(servicesData.services || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedCity && selectedService) {
      router.push(`/${selectedCity}/${selectedService}`);
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      <h2 className="text-xl font-cairo font-bold text-primary-600 mb-4 text-center">ابحث عن شركات نقل العفش</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* City Select */}
          <div className="relative">
            <label htmlFor="city" className="block text-sm font-almarai font-medium text-text-primary mb-1">
              المدينة
            </label>
            <div className="relative">
              <select
                id="city"
                name="city"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="select w-full pr-3 pl-10 py-2 font-almarai"
                disabled={loading || !cities || cities.length === 0}
                required
              >
                <option value="">اختر المدينة</option>
                {cities && cities.map((city) => (
                  <option key={city.englishSlug} value={city.englishSlug}>
                    {city.arabicName}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <ChevronDownIcon className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
          
          {/* Service Select */}
          <div className="relative">
            <label htmlFor="service" className="block text-sm font-almarai font-medium text-text-primary mb-1">
              الخدمة
            </label>
            <div className="relative">
              <select
                id="service"
                name="service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="select w-full pr-3 pl-10 py-2 font-almarai"
                disabled={loading || !services || services.length === 0}
                required
              >
                <option value="">اختر الخدمة</option>
                {services && services.map((service) => (
                  <option key={service.englishSlug} value={service.englishSlug}>
                    {service.arabicName}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <ChevronDownIcon className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Submit Button */}
        <button
          type="submit"
          className="btn btn-primary w-full mt-4 flex items-center justify-center font-cairo font-bold"
          disabled={loading || !selectedCity || !selectedService}
        >
          <MagnifyingGlassIcon className="h-5 w-5 ml-2" />
          بحث
        </button>
      </form>
    </div>
  );
}
