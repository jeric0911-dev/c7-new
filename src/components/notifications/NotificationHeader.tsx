
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User } from 'lucide-react';
import { Notification } from '@/types/notification';
import { formatTimestamp, getNotificationTitle } from '@/utils/notificationUtils';
import NotificationActions from './NotificationActions';

interface NotificationHeaderProps {
  notification: Notification;
  onProfileClick: (imageSrc: string, name: string) => void;
}

const NotificationHeader = ({ notification, onProfileClick }: NotificationHeaderProps) => {
  return (
    <div className="flex items-start gap-3">
      <Avatar 
        className="w-10 h-10 flex-shrink-0 cursor-pointer" 
        onClick={(e) => {
          e.stopPropagation();
          onProfileClick(notification.image, notification.name);
        }}
      >
        <AvatarImage src={notification.image} alt={notification.name} />
        <AvatarFallback className="bg-purple-800 text-purple-200">
          <User size={16} />
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-white text-sm">{notification.name}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-purple-400 font-medium">
              {getNotificationTitle(notification.type)}
            </span>
            <span className="text-xs text-purple-300 flex-shrink-0">
              {formatTimestamp(notification.timestamp)}
            </span>
            <NotificationActions notification={notification} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationHeader;
