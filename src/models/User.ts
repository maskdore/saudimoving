import { ObjectId } from 'mongodb';

export interface User {
  _id?: string | ObjectId;
  google_id: string;
  name: string;
  email: string;
  image?: string;
  role: 'user' | 'company' | 'admin' | 'super_admin';
  company_id?: string | ObjectId; // If the user is associated with a company
  is_verified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSession {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: 'user' | 'company' | 'admin' | 'super_admin';
  company_id?: string;
}
