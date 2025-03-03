import Image from 'next/image';
import { StarIcon, PhoneIcon } from '@heroicons/react/24/solid';
import { MapPinIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';

type CompanyProps = {
  name: string;
  description: string;
  imageUrl: string;
  services: string[];
  rating: number;
  reviewCount: number;
  phone: string;
  whatsapp: string;
  googleMapLink: string;
  slug: string;
};

export default function CompanyCard({
  name,
  description,
  imageUrl,
  services,
  rating,
  reviewCount,
  phone,
  whatsapp,
  googleMapLink,
}: CompanyProps) {
  // Generate stars based on rating
  const stars = Array.from({ length: 5 }).map((_, i) => (
    <StarIcon
      key={i}
      className={`h-5 w-5 ${i < Math.round(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
      aria-hidden="true"
    />
  ));

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition hover:shadow-lg">
      <div className="relative h-48">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500">No image available</span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{name}</h3>
        
        <div className="flex items-center mb-3">
          <div className="flex">{stars}</div>
          <p className="text-sm text-gray-600 mr-2 mx-2">
            {rating.toFixed(1)} ({reviewCount} reviews)
          </p>
        </div>
        
        <p className="text-gray-700 mb-4 line-clamp-3">{description}</p>
        
        {services.length > 0 && (
          <div className="mb-4">
            <p className="font-semibold text-gray-900 mb-1">Services:</p>
            <div className="flex flex-wrap gap-1">
              {services.map((service, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        )}
        
        <div className="border-t border-gray-200 pt-3 space-y-2">
          {phone && (
            <a
              href={`tel:${phone}`}
              className="flex items-center text-green-600 hover:text-green-800"
            >
              <PhoneIcon className="h-5 w-5 mr-2" />
              <span>{phone}</span>
            </a>
          )}
          
          {whatsapp && (
            <a
              href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-green-600 hover:text-green-800"
            >
              <ChatBubbleLeftRightIcon className="h-5 w-5 mr-2" />
              <span>WhatsApp</span>
            </a>
          )}
          
          {googleMapLink && (
            <a
              href={googleMapLink}
              target="_blank"
              rel="noopener noreferrer" 
              className="flex items-center text-blue-600 hover:text-blue-800"
            >
              <MapPinIcon className="h-5 w-5 mr-2" />
              <span>View on Map</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
} 