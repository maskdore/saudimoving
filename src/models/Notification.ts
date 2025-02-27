import { ObjectId } from 'mongodb';

export type NotificationType = 
  | 'new_review'
  | 'new_reply'
  | 'new_reaction'
  | 'review_approved'
  | 'review_rejected'
  | 'reply_approved'
  | 'reply_rejected'
  | 'company_response';

export interface Notification {
  _id?: string | ObjectId;
  user_id: string;
  type: NotificationType;
  content_id: string | ObjectId; // ID of the related content (review, reply, etc.)
  content_type: 'review' | 'reply' | 'reaction';
  message: string;
  is_read: boolean;
  createdAt: Date;
}
