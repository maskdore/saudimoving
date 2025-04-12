'use client';

import MovingCompaniesDisplay from './MovingCompaniesDisplay';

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

export default function ClientMovingCompaniesWrapper({ companies }: { companies: MovingCompany[] }) {
  return <MovingCompaniesDisplay initialCompanies={companies} />;
}
