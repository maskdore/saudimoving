/**
 * Review image model interface
 */
export interface ReviewImage {
  _id?: string;
  review_id: string;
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
