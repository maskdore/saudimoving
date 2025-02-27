'use client';

import React from 'react';
import Image from 'next/image';
import { StarIcon, PhoneIcon, MapPinIcon, ClockIcon, GlobeAltIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/solid';

interface BusinessCardProps {
  business: {
    name: string;
    rating?: number;
    user_ratings_total?: number;
    vicinity?: string;
    photos?: Array<{ photo_reference: string }>;
    formatted_phone_number?: string;
    international_phone_number?: string;
    website?: string;
    url?: string;
    opening_hours?: {
      open_now?: boolean;
      weekday_text?: string[];
    };
    place_id: string;
    types?: string[];
  };
}

export default function BusinessCard({ business }: BusinessCardProps) {
  // Generate image URL
  const getPhotoUrl = () => {
    // If the photo is a direct URL (from mock data)
    if (business.photos && business.photos.length > 0 && typeof business.photos[0] === 'string') {
      return business.photos[0];
    }
    
    // If the photo is a Google Places photo reference
    if (business.photos && business.photos.length > 0 && business.photos[0].photo_reference) {
      // If the photo reference is already a full URL
      if (business.photos[0].photo_reference.startsWith('http')) {
        return business.photos[0].photo_reference;
      }
      
      // If it's a Google Places photo reference (and not a URL)
      if (process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY && !business.photos[0].photo_reference.includes('placehold.co')) {
        return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${business.photos[0].photo_reference}&key=${process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}`;
      }
      
      // If it's a placeholder URL in the photo_reference field
      if (business.photos[0].photo_reference.includes('placehold.co')) {
        return business.photos[0].photo_reference;
      }
    }
    
    // Default placeholder
    return `https://placehold.co/400x200?text=${encodeURIComponent(business.name)}`;
  };
  
  const photoUrl = getPhotoUrl();
  
  // Format services based on business types
  const getServices = () => {
    const services = [];
    
    if (business.types) {
      if (business.types.includes('moving_company')) {
        services.push('نقل عفش');
      }
      if (business.types.includes('furniture_store')) {
        services.push('بيع وشراء أثاث');
      }
      if (business.types.includes('storage')) {
        services.push('تخزين أثاث');
      }
      if (business.types.includes('home_goods_store')) {
        services.push('مستلزمات منزلية');
      }
    }
    
    // Default services if none detected from types
    if (services.length === 0) {
      services.push('نقل عفش');
      services.push('فك وتركيب');
      services.push('تغليف');
    }
    
    return services;
  };
  
  return (
    <div className="card overflow-hidden bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      <div className="relative h-48 w-full">
        <Image
          src={photoUrl}
          alt={business.name}
          fill
          className="object-cover"
        />
      </div>
      
      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-primary mb-2">{business.name}</h3>
        
        {/* Rating */}
        {business.rating && (
          <div className="flex items-center mb-3">
            <div className="flex items-center">
              <StarIcon className="h-5 w-5 text-accent" />
              <span className="mr-1 font-medium">{business.rating}</span>
            </div>
            {business.user_ratings_total && (
              <span className="text-gray-500 text-sm mr-1">
                ({business.user_ratings_total} تقييم)
              </span>
            )}
          </div>
        )}
        
        {/* Services */}
        <div className="mb-3">
          <h4 className="text-sm font-bold mb-1">الخدمات:</h4>
          <div className="flex flex-wrap gap-1">
            {getServices().map((service, index) => (
              <span key={index} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                {service}
              </span>
            ))}
          </div>
        </div>
        
        {/* Address */}
        {business.vicinity && (
          <div className="flex items-center mb-2 text-gray-600">
            <MapPinIcon className="h-5 w-5 ml-1 text-secondary" />
            <span className="text-sm">{business.vicinity}</span>
          </div>
        )}
        
        {/* Phone */}
        {(business.formatted_phone_number || business.international_phone_number) && (
          <div className="flex items-center mb-2 text-gray-600">
            <PhoneIcon className="h-5 w-5 ml-1 text-secondary" />
            <a 
              href={`tel:${(business.formatted_phone_number || business.international_phone_number || '').replace(/\s/g, '')}`}
              className="text-sm text-blue-600 hover:underline"
            >
              {business.formatted_phone_number || business.international_phone_number}
            </a>
          </div>
        )}
        
        {/* Website */}
        {business.website && (
          <div className="flex items-center mb-2 text-gray-600">
            <GlobeAltIcon className="h-5 w-5 ml-1 text-secondary" />
            <a 
              href={business.website} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-blue-600 hover:underline truncate max-w-[200px]"
            >
              {new URL(business.website).hostname}
            </a>
          </div>
        )}
        
        {/* Open/Closed Status */}
        {business.opening_hours && (
          <div className="mb-3">
            <span
              className={`text-sm px-2 py-1 rounded ${
                business.opening_hours.open_now
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}
            >
              {business.opening_hours.open_now ? 'مفتوح الآن' : 'مغلق الآن'}
            </span>
          </div>
        )}
        
        {/* Action Buttons */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <a
            href={`https://www.google.com/maps/place/?q=place_id:${business.place_id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary text-center text-sm py-2"
          >
            عرض التفاصيل
          </a>
          
          {business.formatted_phone_number && (
            <a
              href={`tel:${business.formatted_phone_number.replace(/\s/g, '')}`}
              className="btn bg-green-600 hover:bg-green-700 text-white text-center text-sm py-2"
            >
              اتصل الآن
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
