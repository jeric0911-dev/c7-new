
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Notification } from '@/types/notification';

interface NotificationTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  notifications: Notification[];
}

const NotificationTabs = ({ activeTab, onTabChange, notifications }: NotificationTabsProps) => {
  const getUnreadCount = (type: string) => {
    if (type === 'all') return notifications.filter(n => !n.isRead).length;
    return notifications.filter(n => n.type === type && !n.isRead).length;
  };

  return (
    <div className="px-4 sm:px-6">
      <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-secondary/20">
          <TabsTrigger value="all" className="text-xs">
            All
            {getUnreadCount('all') > 0 && (
              <Badge variant="destructive" className="ml-1 text-xs px-1 py-0">
                {getUnreadCount('all')}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="meetup" className="text-xs">
            Meetup
            {getUnreadCount('meetup') > 0 && (
              <Badge variant="destructive" className="ml-1 text-xs px-1 py-0">
                {getUnreadCount('meetup')}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="message" className="text-xs">
            Messages
            {getUnreadCount('message') > 0 && (
              <Badge variant="destructive" className="ml-1 text-xs px-1 py-0">
                {getUnreadCount('message')}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="ai-match" className="text-xs">
            AI Match
            {getUnreadCount('ai-match') > 0 && (
              <Badge variant="destructive" className="ml-1 text-xs px-1 py-0">
                {getUnreadCount('ai-match')}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
};

export default NotificationTabs;
