
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Notification } from '@/types/notification';

interface NotificationButtonsProps {
  notification: Notification;
  isDeclined: boolean;
  onAcceptMeetup: (id: string, name: string) => void;
  onDeclineMeetup: (id: string, name: string) => void;
}

const NotificationButtons = ({ 
  notification, 
  isDeclined, 
  onAcceptMeetup, 
  onDeclineMeetup 
}: NotificationButtonsProps) => {
  if (notification.type !== 'meetup') return null;

  return (
    <div className="flex gap-2 mt-3 pl-13">
      <Button
        size="sm"
        onClick={(e) => {
          e.stopPropagation();
          onAcceptMeetup(notification.id, notification.name);
        }}
        disabled={isDeclined}
        className={cn(
          "flex-1",
          isDeclined 
            ? "bg-black/50 hover:bg-black/50 text-purple-500/50 cursor-not-allowed" 
            : "bg-purple-700 hover:bg-purple-800 text-white"
        )}
      >
        <Check size={14} className="mr-1" />
        Accept
      </Button>
      <Button
        size="sm"
        onClick={(e) => {
          e.stopPropagation();
          onDeclineMeetup(notification.id, notification.name);
        }}
        disabled={isDeclined}
        className={cn(
          "flex-1",
          isDeclined 
            ? "bg-black/50 hover:bg-black/50 text-purple-500/50 cursor-not-allowed"
            : "bg-purple-900 hover:bg-purple-950 text-white"
        )}
      >
        <X size={14} className="mr-1" />
        Decline
      </Button>
    </div>
  );
};

export default NotificationButtons;
