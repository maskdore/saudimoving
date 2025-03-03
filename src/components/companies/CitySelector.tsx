import { useState, useEffect } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { MapPinIcon } from '@heroicons/react/24/solid';

type CitySelectorProps = {
  cities: string[];
  selectedCity?: string;
};

export default function CitySelector({ cities, selectedCity }: CitySelectorProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [localSelectedCity, setLocalSelectedCity] = useState(selectedCity || '');

  useEffect(() => {
    setLocalSelectedCity(selectedCity || '');
  }, [selectedCity]);

  const handleCityChange = (city: string) => {
    setLocalSelectedCity(city);
    
    // Create new search params
    const params = new URLSearchParams(searchParams);
    params.set('city', city);
    
    // Navigate to new URL with selected city
    router.push(`${pathname}?${params.toString()}`);
  };

  // If no cities are available, don't render the component
  if (!cities || cities.length === 0) {
    return null;
  }

  return (
    <div className="w-full bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex items-center mb-3">
        <MapPinIcon className="h-5 w-5 text-blue-600 mr-2" />
        <h3 className="text-lg font-semibold text-gray-800">Select a City</h3>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {cities.map((city) => (
          <button
            key={city}
            onClick={() => handleCityChange(city)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              localSelectedCity === city
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
            }`}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
} 