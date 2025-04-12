'use client';

import CompanyPromoCard from '../ui/CompanyPromoCard';

interface TopCompaniesProps {
  citySlug?: string;
  cityName?: string;
}

export default function TopCompanies({ citySlug, cityName }: TopCompaniesProps) {
  return <CompanyPromoCard />;
}
