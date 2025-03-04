/**
 * Place model interface
 */
export interface IPlace {
  _id?: string;
  citySlug: string;
  serviceSlug: string;
  query: string;
  results: unknown[];
  nextPageToken?: string;
  status: string;
  createdAt?: Date;
  updatedAt?: Date;
  expiresAt?: Date;
}

// Type export without MongoDB dependency
export const Place = {} as { [key: string]: unknown };

export default Place;
