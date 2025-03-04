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
      <div 
        className="bg-gradient-to-r from-blue-500 to-primary text-white rounded-lg shadow-lg p-6 my-8 text-center cursor-pointer transform transition-transform hover:scale-105"
        onClick={() => {
          const form = document.getElementById('pricing-form');
          if (form) {
            form.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      >
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="bg-white rounded-full p-4 shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold">احصل على عروض أسعار مجانية</h3>
          <p className="text-lg">نوفر لك أفضل عروض الأسعار من شركات نقل العفش المعتمدة</p>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-primary font-bold py-3 px-6 rounded-full shadow-md transition-colors mt-2 flex items-center">
            <span>احصل على تسعير مجاني الآن</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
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
