/**
 * City model interface
 */
export interface ICity {
  _id?: string;
  arabicName: string;
  englishSlug: string;
  description?: string;
  metaTitle?: string;
  metaDescription?: string;
  population?: number;
  region?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  createdAt?: Date;
  updatedAt?: Date;
}

// Type export without MongoDB dependency
export const City = {} as { [key: string]: unknown };

export default City;
