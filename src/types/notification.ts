
export interface Notification {
  id: string;
  type: 'meetup' | 'message' | 'ai-match' | 'event-news';
  name: string;
  profession: string;
  mission: string;
  image: string;
  timestamp: Date;
  isRead: boolean;
  messageData?: {
    sender_id: string;
    sender_name: string;
    message_id: string;
    full_message: string;
  };
}
