'use client';

import React from 'react';
import Image from 'next/image';
import { 
  StarIcon, 
  PhoneIcon, 
  MapPinIcon, 
  ClockIcon, 
  GlobeAltIcon, 
  ChatBubbleLeftRightIcon,
  CheckBadgeIcon,
  TruckIcon,
  WrenchScrewdriverIcon,
  ArchiveBoxIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/solid';

interface EnhancedBusinessCardProps {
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
    // Custom fields
    custom_description?: string;
    custom_services?: string[];
  };
  featured?: boolean;
}

export default function EnhancedBusinessCard({ business, featured = false }: EnhancedBusinessCardProps) {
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
        // For Google content URLs, use a more reliable format
        if (business.photos[0].photo_reference.includes('googleusercontent.com')) {
          // Use a more reliable image size parameter
          return business.photos[0].photo_reference.split('=')[0] + '=w400-h300-s';
        }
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
    
    // Default placeholder - use a static image from the public directory
    return '/images/placeholder-business.jpg';
  };
  
  const [photoUrl, setPhotoUrl] = React.useState(getPhotoUrl());
  const [imageError, setImageError] = React.useState(false);
  
  // Handle image loading error
  const handleImageError = () => {
    setImageError(true);
    // Use a static image from the public directory
    setPhotoUrl('/images/placeholder-business.jpg');
  };
  
  // Format services based on business types or custom services
  const getServices = () => {
    // If custom services are provided, use them
    if (business.custom_services && business.custom_services.length > 0) {
      return business.custom_services;
    }
    
    // Otherwise, derive from types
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
      if (business.types.includes('assembly')) {
        services.push('فك وتركيب');
      }
      if (business.types.includes('packaging')) {
        services.push('تغليف');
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
  
  // Get service icon
  const getServiceIcon = (service: string) => {
    if (service.includes('نقل')) {
      return <TruckIcon className="h-4 w-4 text-primary" />;
    }
    if (service.includes('فك') || service.includes('تركيب')) {
      return <WrenchScrewdriverIcon className="h-4 w-4 text-primary" />;
    }
    if (service.includes('تغليف')) {
      return <ArchiveBoxIcon className="h-4 w-4 text-primary" />;
    }
    if (service.includes('تخزين')) {
      return <ArchiveBoxIcon className="h-4 w-4 text-primary" />;
    }
    if (service.includes('ضمان')) {
      return <ShieldCheckIcon className="h-4 w-4 text-primary" />;
    }
    return <CheckBadgeIcon className="h-4 w-4 text-primary" />;
  };
  
  return (
    <div className={`card overflow-hidden bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ${featured ? 'border-2 border-primary' : ''}`}>
      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-0 right-0 bg-primary text-white px-3 py-1 z-10 rounded-bl-lg">
          مميز
        </div>
      )}
      
      {/* Image */}
      <div className="relative h-56 w-full">
        <Image
          src={photoUrl}
          alt={business.name}
          fill
          className="object-cover"
          onError={handleImageError}
        />
      </div>
      
      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-primary mb-2">{business.name}</h3>
        
        {/* Description */}
        {business.custom_description && (
          <p className="text-gray-600 mb-3 text-sm">{business.custom_description}</p>
        )}
        
        {/* Rating */}
        {business.rating && (
          <div className="flex items-center mb-4">
            <div className="flex items-center bg-yellow-50 px-2 py-1 rounded">
              <StarIcon className="h-5 w-5 text-yellow-500" />
              <span className="mr-1 font-medium">{business.rating}</span>
            </div>
            {business.user_ratings_total && (
              <span className="text-gray-500 text-sm mr-2">
                ({business.user_ratings_total} تقييم)
              </span>
            )}
          </div>
        )}
        
        {/* Services */}
        <div className="mb-4">
          <h4 className="text-sm font-bold mb-2 text-gray-700">الخدمات:</h4>
          <div className="flex flex-wrap gap-2">
            {getServices().map((service, index) => (
              <div key={index} className="flex items-center bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                {getServiceIcon(service)}
                <span className="mr-1">{service}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Contact Info */}
        <div className="bg-gray-50 p-3 rounded-lg mb-4">
          {/* Address */}
          {business.vicinity && (
            <div className="flex items-center mb-2 text-gray-600">
              <MapPinIcon className="h-5 w-5 ml-2 text-gray-500" />
              <span className="text-sm">{business.vicinity}</span>
            </div>
          )}
          
          {/* Phone */}
          {(business.formatted_phone_number || business.international_phone_number) && (
            <div className="flex items-center mb-2 text-gray-600">
              <PhoneIcon className="h-5 w-5 ml-2 text-gray-500" />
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
            <div className="flex items-center text-gray-600">
              <GlobeAltIcon className="h-5 w-5 ml-2 text-gray-500" />
              <a 
                href={business.website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline truncate max-w-[200px]"
              >
                {business.website.startsWith('http') ? new URL(business.website).hostname : business.website}
              </a>
            </div>
          )}
        </div>
        
        {/* Open/Closed Status */}
        {business.opening_hours && (
          <div className="mb-4">
            <span
              className={`text-sm px-3 py-1 rounded-full ${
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
        <div className="mt-4 grid grid-cols-2 gap-3">
          <a
            href={business.url || `https://www.google.com/maps/place/?q=place_id:${business.place_id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-primary hover:bg-primary-dark text-white text-center py-2 rounded-lg transition-colors duration-300"
          >
            عرض التفاصيل
          </a>
          
          {(business.formatted_phone_number || business.international_phone_number) && (
            <a
              href={`tel:${(business.formatted_phone_number || business.international_phone_number || '').replace(/\s/g, '')}`}
              className="btn bg-green-600 hover:bg-green-700 text-white text-center py-2 rounded-lg transition-colors duration-300"
            >
              اتصل الآن
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
