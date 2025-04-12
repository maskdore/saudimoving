/**
 * Reply model interface
 */
export interface Reply {
  _id?: string;
  review_id: string;
  user_id: string;
  content: string;
  is_company_reply: boolean;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
  updatedAt: Date;
}

export interface ReplyWithUser extends Reply {
  user: {
    name: string;
    image?: string;
  };
  reactionCount: number;
}
