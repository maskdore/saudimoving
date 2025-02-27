import { ObjectId } from 'mongodb';

export type ReactionType = 'like' | 'helpful' | 'insightful' | 'disagree';

export interface Reaction {
  _id?: string | ObjectId;
  user_id: string;
  content_id: string | ObjectId; // Can be review_id or reply_id
  content_type: 'review' | 'reply';
  reaction_type: ReactionType;
  createdAt: Date;
}

export interface ReactionCount {
  content_id: string | ObjectId;
  content_type: 'review' | 'reply';
  counts: {
    [key in ReactionType]?: number;
  };
  total: number;
}
