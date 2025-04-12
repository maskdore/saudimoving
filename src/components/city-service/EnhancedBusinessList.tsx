'use client';

import React from 'react';
import CompanyPromoCard from '../ui/CompanyPromoCard';

interface EnhancedBusinessListProps {
  loading?: boolean;
  error?: string;
}

export default function EnhancedBusinessList({ 
  loading = false, 
  error
}: EnhancedBusinessListProps) {
  // Use CompanyPromoCard instead of business listings
  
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

  // Always return the CompanyPromoCard component
  return <CompanyPromoCard />;
}
