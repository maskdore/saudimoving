'use client';

import React from 'react';
import BusinessCard from '../ui/BusinessCard';

interface BusinessListProps {
  businesses: any[];
  loading: boolean;
  error?: string;
}

export default function BusinessList({ businesses, loading, error }: BusinessListProps) {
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

  if (!businesses || businesses.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-md p-4 my-4">
        <p>لم يتم العثور على شركات نقل عفش في هذه المنطقة. يرجى تجربة مدينة أخرى أو خدمة أخرى.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {businesses.map((business) => (
        <BusinessCard key={business.place_id} business={business} />
      ))}
    </div>
  );
}
