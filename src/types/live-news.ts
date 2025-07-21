export interface PostMedia {
  url: string;
  type: 'image' | 'video';
  name: string;
}

export interface LivePost {
  id: string;
  user_id: string;
  event_id?: string;
  content: string;
  media: PostMedia[];
  post_type: string;
  status: string;
  created_at: string;
  created_by_name: string;
  created_by_image?: string;
}

export interface BlockedUser {
  id: string;
  user_id: string;
  event_id?: string;
  blocked_by: string;
  blocked_at: string;
  reason?: string;
}