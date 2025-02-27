'use client';

import React from 'react';
import EnhancedBusinessCard from '../ui/EnhancedBusinessCard';
import { getCompaniesByCity, getCompaniesByCityAndService, companyToBusiness } from '@/data/company-data';

interface EnhancedBusinessListProps {
  businesses?: any[];
  citySlug?: string;
  serviceSlug?: string;
  loading?: boolean;
  error?: string;
  useMockCompanies?: boolean;
}

export default function EnhancedBusinessList({ 
  businesses, 
  citySlug, 
  serviceSlug,
  loading = false, 
  error, 
  useMockCompanies = false // Default to false to prioritize Google Maps results
}: EnhancedBusinessListProps) {
  // Get companies from the sheet data
  const displayBusinesses = React.useMemo(() => {
    let sheetCompanies: any[] = [];
    let apiBusinesses: any[] = [];
    
    // If citySlug and serviceSlug are provided, get companies by city and service
    if (useMockCompanies && citySlug && serviceSlug) {
      console.log(`Getting companies for ${citySlug} and ${serviceSlug}`);
      const companies = getCompaniesByCityAndService(citySlug, serviceSlug);
      console.log(`Found ${companies.length} companies from sheet for ${citySlug} and ${serviceSlug}`);
      sheetCompanies = companies.map(company => companyToBusiness(company));
    }
    // If only citySlug is provided, get all companies in that city
    else if (useMockCompanies && citySlug) {
      console.log(`Getting all companies for ${citySlug}`);
      const companies = getCompaniesByCity(citySlug);
      console.log(`Found ${companies.length} companies from sheet for ${citySlug}`);
      sheetCompanies = companies.map(company => companyToBusiness(company));
    }
    
    // Add Google Maps API businesses after sheet companies
    if (businesses && businesses.length > 0) {
      console.log(`Found ${businesses.length} businesses from API`);
      // Filter out any API businesses that have the same name as sheet companies
      // to avoid duplicates
      const sheetCompanyNames = new Set(sheetCompanies.map(company => company.name));
      apiBusinesses = businesses.filter(business => !sheetCompanyNames.has(business.name));
      console.log(`After filtering, ${apiBusinesses.length} API businesses remain`);
    }
    
    // Combine sheet companies and API businesses, with sheet companies first
    const result = [...sheetCompanies, ...apiBusinesses];
    console.log(`Total businesses to display: ${result.length}`);
    return result;
  }, [businesses, citySlug, serviceSlug, useMockCompanies]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error && displayBusinesses.length === 0) {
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
          featured={business.featured || false} // Use featured flag from business data
        />
      ))}
    </div>
  );
}
