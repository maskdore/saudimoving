/**
 * Company type definition
 */

export interface Company {
  place_id: string;
  name: string;
  cityName: string;
  cityArabicName?: string;
  address?: string;
  vicinity?: string;
  phone?: string;
  formatted_phone_number?: string;
  international_phone_number?: string;
  website?: string;
  rating?: number;
  reviews?: number;
  user_ratings_total?: number;
  photos?: Array<string | { photo_reference: string }>;
  services?: string[];
  serviceTypes?: string[];
  types?: string[];
  opening_hours?: {
    open_now?: boolean;
    weekday_text?: string[];
  };
  location?: {
    lat: number;
    lng: number;
  };
  custom_description?: string;
  custom_services?: string[];
  featured?: boolean;
  primaryCity?: string;
}
