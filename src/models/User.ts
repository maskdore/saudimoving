/**
 * User model interface
 */
export interface User {
  _id?: string;
  google_id: string;
  name: string;
  email: string;
  image?: string;
  role: 'user' | 'company' | 'admin' | 'super_admin';
  company_id?: string; // If the user is associated with a company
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
