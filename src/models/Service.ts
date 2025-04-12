/**
 * Service model interface
 */
export interface IService {
  _id?: string;
  arabicName: string;
  englishSlug: string;
  description?: string;
  metaTitle?: string;
  metaDescription?: string;
  category?: string;
  icon?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Type export without MongoDB dependency
export const Service = {} as { [key: string]: unknown };

export default Service;
