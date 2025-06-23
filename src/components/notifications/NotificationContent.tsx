
import { Notification } from '@/types/notification';

interface NotificationContentProps {
  notification: Notification;
  isExpanded: boolean;
  onToggleExpansion: (id: string) => void;
}

const NotificationContent = ({ notification, isExpanded, onToggleExpansion }: NotificationContentProps) => {
  const shouldShowMore = notification.mission.length > 80;

  const truncateMission = (mission: string, maxLength: number = 80) => {
    if (mission.length <= maxLength) return mission;
    return mission.substring(0, maxLength) + '...';
  };

  return (
    <div className="pl-13">
      <p className="font-medium mb-1 text-purple-200 text-sm">
        {notification.profession}
      </p>
      <div 
        className="text-white leading-relaxed text-sm cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          if (shouldShowMore) {
            onToggleExpansion(notification.id);
          }
        }}
      >
        {isExpanded ? (
          <span>{notification.mission}</span>
        ) : (
          <span>
            {truncateMission(notification.mission)}
            {shouldShowMore && (
              <span className="text-purple-400 hover:underline ml-1">more...</span>
            )}
          </span>
        )}
      </div>
    </div>
  );
};

export default NotificationContent;
