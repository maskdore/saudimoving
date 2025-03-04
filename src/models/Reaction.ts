/**
 * Reaction model interface
 */
export type ReactionType = 'like' | 'helpful' | 'insightful' | 'disagree';

export interface Reaction {
  _id?: string;
  user_id: string;
  content_id: string; // Can be review_id or reply_id
  content_type: 'review' | 'reply';
  reaction_type: ReactionType;
  createdAt: Date;
}

export interface ReactionCount {
  content_id: string;
  content_type: 'review' | 'reply';
  counts: {
    [key in ReactionType]?: number;
  };
  total: number;
}
