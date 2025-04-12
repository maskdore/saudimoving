'use client';

import { useState } from 'react';
import CompanyCard from './CompanyCard';
import StatisticsSummary from './StatisticsSummary';
import CitySelector from './CitySelector';

interface MovingCompany {
  id: string;
  name: string;
  location: string;
  rating: number;
  imageUrl: string;
  services: string[];
  contactNumber: string;
  website?: string;
}

export default function MovingCompaniesDisplay({ initialCompanies = [] }: { initialCompanies: MovingCompany[] }) {
  const [companies, setCompanies] = useState(initialCompanies);
  const [selectedCity, setSelectedCity] = useState('all');
  
  const handleCityChange = (city: string) => {
    setSelectedCity(city);
    // Aquí normalmente se haría una llamada a la API para filtrar por ciudad
    // Por ahora solo simulamos el filtrado
    if (city === 'all') {
      setCompanies(initialCompanies);
    } else {
      setCompanies(initialCompanies.filter(company => company.location.includes(city)));
    }
  };
  
  return (
    <div className="space-y-8">
      <StatisticsSummary 
        totalCompanies={initialCompanies.length} 
        citiesServed={10} 
        satisfiedCustomers={5000} 
      />
      
      <CitySelector selectedCity={selectedCity} onCityChange={handleCityChange} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map(company => (
          <CompanyCard key={company.id} company={company} />
        ))}
      </div>
    </div>
  );
} 