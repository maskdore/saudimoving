import { ObjectId } from 'mongodb';

export interface Reply {
  _id?: string | ObjectId;
  review_id: string | ObjectId;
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
