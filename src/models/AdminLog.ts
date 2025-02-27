import { ObjectId } from 'mongodb';

export type AdminActionType = 
  | 'review_approve'
  | 'review_reject'
  | 'reply_approve'
  | 'reply_reject'
  | 'user_ban'
  | 'user_unban'
  | 'company_verify'
  | 'company_unverify'
  | 'content_delete'
  | 'content_edit';

export interface AdminLog {
  _id?: string | ObjectId;
  admin_id: string;
  action_type: AdminActionType;
  content_id: string | ObjectId; // ID of the content being acted upon
  content_type: 'review' | 'reply' | 'user' | 'company';
  reason?: string;
  previous_state?: any; // For tracking changes
  new_state?: any; // For tracking changes
  createdAt: Date;
}
