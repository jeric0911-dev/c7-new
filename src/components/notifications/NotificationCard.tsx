
import { cn } from '@/lib/utils';
import { Notification } from '@/types/notification';
import NotificationHeader from './NotificationHeader';
import NotificationContent from './NotificationContent';
import NotificationButtons from './NotificationButtons';

interface NotificationCardProps {
  notification: Notification;
  isSelected: boolean;
  isExpanded: boolean;
  isDeclined: boolean;
  playingAudio: string | null;
  onTap: (id: string) => void;
  onProfileClick: (imageSrc: string, name: string) => void;
  onToggleExpansion: (id: string) => void;
  onPlayAudio: (id: string, audioUrl?: string) => void;
  onAcceptMeetup: (id: string, name: string) => void;
  onDeclineMeetup: (id: string, name: string) => void;
}

const NotificationCard = ({
  notification,
  isSelected,
  isExpanded,
  isDeclined,
  playingAudio,
  onTap,
  onProfileClick,
  onToggleExpansion,
  onPlayAudio,
  onAcceptMeetup,
  onDeclineMeetup
}: NotificationCardProps) => {
  return (
    <div
      onClick={() => onTap(notification.id)}
      className={cn(
        "p-3 rounded-lg border cursor-pointer transition-colors",
        isSelected
          ? "bg-purple-900/30 border-purple-500/50"
          : "bg-black/40 border-purple-800/30 hover:bg-purple-900/20",
        !notification.isRead && "border-l-4 border-l-purple-400"
      )}
    >
      <NotificationHeader 
        notification={notification}
        onProfileClick={onProfileClick}
      />
      <NotificationContent
        notification={notification}
        isExpanded={isExpanded}
        onToggleExpansion={onToggleExpansion}
      />
      <NotificationButtons
        notification={notification}
        isDeclined={isDeclined}
        onAcceptMeetup={onAcceptMeetup}
        onDeclineMeetup={onDeclineMeetup}
      />
    </div>
  );
};

export default NotificationCard;
