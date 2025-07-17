
import { Tabs, TabsContent } from '@/components/ui/tabs';
import NotificationCard from './NotificationCard';
import { Notification } from '@/types/notification';

interface NotificationsListProps {
  activeTab: string;
  notifications: Notification[];
  selectedNotifications: string[];
  expandedMissions: string[];
  declinedMeetups: string[];
  playingAudio: string | null;
  onNotificationTap: (id: string) => void;
  onProfileClick: (imageSrc: string, name: string) => void;
  onToggleExpansion: (id: string) => void;
  onPlayAudio: (id: string, audioUrl?: string) => void;
  onAcceptMeetup: (id: string, name: string) => void;
  onDeclineMeetup: (id: string, name: string) => void;
  onMarkAsRead?: (id: string) => void;
}

const NotificationsList = ({
  activeTab,
  notifications,
  selectedNotifications,
  expandedMissions,
  declinedMeetups,
  playingAudio,
  onNotificationTap,
  onProfileClick,
  onToggleExpansion,
  onPlayAudio,
  onAcceptMeetup,
  onDeclineMeetup
}: NotificationsListProps) => {
  const getFilteredNotifications = () => {
    if (activeTab === 'all') return notifications;
    return notifications.filter(notification => notification.type === activeTab);
  };

  const renderNotificationCard = (notification: Notification) => {
    return (
      <NotificationCard
        key={notification.id}
        notification={notification}
        isSelected={selectedNotifications.includes(notification.id)}
        isExpanded={expandedMissions.includes(notification.id)}
        isDeclined={declinedMeetups.includes(notification.id)}
        playingAudio={playingAudio}
        onTap={onNotificationTap}
        onProfileClick={onProfileClick}
        onToggleExpansion={onToggleExpansion}
        onPlayAudio={onPlayAudio}
        onAcceptMeetup={onAcceptMeetup}
        onDeclineMeetup={onDeclineMeetup}
      />
    );
  };

  return (
    <div className="px-4 sm:px-6 pb-6">
      <Tabs value={activeTab}>
        <TabsContent value="all" className="space-y-3">
          {getFilteredNotifications().map(renderNotificationCard)}
        </TabsContent>
        <TabsContent value="meetup" className="space-y-3">
          {getFilteredNotifications().map(renderNotificationCard)}
        </TabsContent>
        <TabsContent value="message" className="space-y-3">
          {getFilteredNotifications().map(renderNotificationCard)}
        </TabsContent>
        <TabsContent value="ai-match" className="space-y-3">
          {getFilteredNotifications().map(renderNotificationCard)}
        </TabsContent>
        <TabsContent value="event-news" className="space-y-3">
          {getFilteredNotifications().map(renderNotificationCard)}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default NotificationsList;
