'use client';

import Link from 'next/link';

interface RelatedLinksProps {
  citySlug: string;
  cityName: string;
  serviceSlug: string;
  serviceName: string;
  topCities: { englishSlug: string; arabicName: string }[];
  topServices: { englishSlug: string; arabicName: string }[];
}

export default function RelatedLinks({
  citySlug,
  cityName,
  serviceSlug,
  serviceName,
  topCities,
  topServices,
}: RelatedLinksProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
      {/* Related Services in Same City */}
      <div className="card p-6 bg-white shadow-md rounded-lg">
        <h3 className="text-xl font-cairo font-bold text-primary-600 mb-4">
          خدمات أخرى في {cityName}
        </h3>
        
        <ul className="space-y-2">
          {topServices
            .filter(service => service.englishSlug !== serviceSlug)
            .slice(0, 13)
            .map(service => (
              <li key={service.englishSlug} className="hover:bg-gray-50 rounded-md">
                <Link 
                  href={`/${citySlug}/${service.englishSlug}`}
                  className="block p-2 text-text-primary font-almarai hover:text-primary transition-colors"
                >
                  {service.arabicName} في {cityName}
                </Link>
              </li>
            ))}
        </ul>
      </div>
      
      {/* Same Service in Other Cities */}
      <div className="card p-6 bg-white shadow-md rounded-lg">
        <h3 className="text-xl font-cairo font-bold text-primary-600 mb-4">
          {serviceName} في مدن أخرى
        </h3>
        
        <ul className="space-y-2">
          {topCities
            .filter(city => city.englishSlug !== citySlug)
            .slice(0, 13)
            .map(city => (
              <li key={city.englishSlug} className="hover:bg-gray-50 rounded-md">
                <Link 
                  href={`/${city.englishSlug}/${serviceSlug}`}
                  className="block p-2 text-text-primary font-almarai hover:text-primary transition-colors"
                >
                  {serviceName} في {city.arabicName}
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
