
export interface Notification {
  id: string;
  type: 'meetup' | 'message' | 'ai-match' | 'event-news';
  name: string;
  profession: string;
  mission: string;
  image: string;
  timestamp: Date;
  isRead: boolean;
  hasAudio?: boolean;
  audioUrl?: string;
}
