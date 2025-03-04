/**
 * Admin log model interface
 */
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
  _id?: string;
  admin_id: string;
  action_type: AdminActionType;
  content_id: string; // ID of the content being acted upon
  content_type: 'review' | 'reply' | 'user' | 'company';
  reason?: string;
  previous_state?: unknown; // For tracking changes
  new_state?: unknown; // For tracking changes
  createdAt: Date;
}
