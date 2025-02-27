import { ObjectId } from 'mongodb';

export interface ReviewImage {
  _id?: string | ObjectId;
  review_id: string | ObjectId;
  url: string;
  thumbnail_url: string;
  status: 'pending' | 'approved' | 'rejected';
  moderation_result?: {
    is_safe: boolean;
    categories?: {
      adult?: number;
      violence?: number;
      racy?: number;
    };
    reason?: string;
  };
  createdAt: Date;
}
