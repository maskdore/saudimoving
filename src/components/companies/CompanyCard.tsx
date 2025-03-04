'use client';

import Image from 'next/image';
import Link from 'next/link';
import { StarIcon } from '@heroicons/react/24/solid';

interface Company {
  id: string;
  name: string;
  location: string;
  rating: number;
  imageUrl: string;
  services: string[];
  contactNumber: string;
  website?: string;
}

export default function CompanyCard({ company }: { company: Company }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 w-full">
        <Image 
          src={company.imageUrl || '/images/placeholder-company.jpg'} 
          alt={company.name}
          fill
          className="object-cover"
        />
      </div>
      
      <div className="p-4">
        <h3 className="text-xl font-bold text-primary mb-2">{company.name}</h3>
        
        <div className="flex items-center mb-2">
          <span className="text-gray-600 text-sm mr-2">{company.location}</span>
        </div>
        
        <div className="flex items-center mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <StarIcon 
                key={i} 
                className={`h-5 w-5 ${i < Math.round(company.rating) ? 'text-yellow-400' : 'text-gray-200'}`} 
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 mr-1">{company.rating.toFixed(1)}</span>
        </div>
        
        <div className="mb-3">
          <h4 className="text-sm font-semibold text-primary mb-1">الخدمات:</h4>
          <div className="flex flex-wrap gap-1">
            {company.services.slice(0, 3).map((service, index) => (
              <span key={index} className="bg-gray-100 text-xs px-2 py-1 rounded-full">
                {service}
              </span>
            ))}
            {company.services.length > 3 && (
              <span className="bg-gray-100 text-xs px-2 py-1 rounded-full">
                +{company.services.length - 3}
              </span>
            )}
          </div>
        </div>
        
        <div className="flex flex-wrap justify-between mt-4">
          <Link href={`/company/${company.id}`} className="btn btn-primary text-sm">
            عرض التفاصيل
          </Link>
          
          <a href={`tel:${company.contactNumber}`} className="btn btn-secondary text-sm">
            اتصل الآن
          </a>
        </div>
      </div>
    </div>
  );
} 