'use client';

import React from 'react';
import EnhancedBusinessCard from '../ui/EnhancedBusinessCard';
import { getCompaniesByCity, companyToBusiness } from '@/data/company-data';

interface EnhancedBusinessListProps {
  businesses?: any[];
  citySlug?: string;
  loading?: boolean;
  error?: string;
  useMockCompanies?: boolean;
}

export default function EnhancedBusinessList({ 
  businesses, 
  citySlug, 
  loading = false, 
  error, 
  useMockCompanies = false 
}: EnhancedBusinessListProps) {
  // If useMockCompanies is true and citySlug is provided, get companies from the mock data
  const displayBusinesses = React.useMemo(() => {
    if (useMockCompanies && citySlug) {
      const companies = getCompaniesByCity(citySlug);
      return companies.map(company => companyToBusiness(company));
    }
    return businesses || [];
  }, [businesses, citySlug, useMockCompanies]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-800 rounded-md p-4 my-4">
        <p>{error}</p>
      </div>
    );
  }

  if (!displayBusinesses || displayBusinesses.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-md p-4 my-4">
        <p>لم يتم العثور على شركات نقل عفش في هذه المنطقة. يرجى تجربة مدينة أخرى أو خدمة أخرى.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {displayBusinesses.map((business, index) => (
        <EnhancedBusinessCard 
          key={business.place_id || index} 
          business={business} 
          featured={index === 0} // Mark the first business as featured
        />
      ))}
    </div>
  );
}
