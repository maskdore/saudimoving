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
  useMockCompanies = false // Set to false to prevent using mock data
}: EnhancedBusinessListProps) {
  // Return empty array to remove all company listings as requested
  const displayBusinesses: any[] = [];
  console.log('Company listings have been disabled as requested');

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
      <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-md p-4 my-4 text-center">
        <p className="text-xl font-semibold py-8">جاري اضافة شركات جديدة</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:gap-8">
      {displayBusinesses.map((business) => (
        <EnhancedBusinessCard 
          key={business.id} 
          business={business}
          citySlug={citySlug}
          serviceSlug={serviceSlug}
        />
      ))}
    </div>
  );
}
