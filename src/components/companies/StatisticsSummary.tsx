'use client';

import { BuildingStorefrontIcon, MapPinIcon, UserGroupIcon } from '@heroicons/react/24/outline';

interface StatisticsSummaryProps {
  totalCompanies: number;
  citiesServed: number;
  satisfiedCustomers: number;
}

export default function StatisticsSummary({
  totalCompanies,
  citiesServed,
  satisfiedCustomers
}: StatisticsSummaryProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white p-6 rounded-lg shadow-md border-r-4 border-primary">
        <div className="flex items-center">
          <div className="bg-primary-50 p-3 rounded-full mr-4">
            <BuildingStorefrontIcon className="h-8 w-8 text-primary" />
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">{totalCompanies}+</div>
            <div className="text-gray-600">شركة نقل عفش</div>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-md border-r-4 border-secondary">
        <div className="flex items-center">
          <div className="bg-secondary-50 p-3 rounded-full mr-4">
            <MapPinIcon className="h-8 w-8 text-secondary" />
          </div>
          <div>
            <div className="text-2xl font-bold text-secondary">{citiesServed}+</div>
            <div className="text-gray-600">مدينة في المملكة</div>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-md border-r-4 border-accent">
        <div className="flex items-center">
          <div className="bg-accent-50 p-3 rounded-full mr-4">
            <UserGroupIcon className="h-8 w-8 text-accent" />
          </div>
          <div>
            <div className="text-2xl font-bold text-accent">{satisfiedCustomers}+</div>
            <div className="text-gray-600">عميل راضي عن الخدمة</div>
          </div>
        </div>
      </div>
    </div>
  );
} 