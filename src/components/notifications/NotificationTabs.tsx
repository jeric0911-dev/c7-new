
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RefreshCcw } from 'lucide-react';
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

  // Mock count for new AI matches - in real app this would come from your match service
  const newAIMatchesCount = 3;

  const handleAIMatchUpdate = () => {
    console.log('Checking for new AI matches...');
    // This would typically trigger a refresh of AI matches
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

      {/* A.I Match Update Button */}
      <div className="mt-4">
        <Button
          onClick={handleAIMatchUpdate}
          variant="outline"
          className="w-full bg-purple-900/30 border-purple-500/50 text-white hover:bg-purple-800/40 hover:border-purple-400 flex items-center gap-2"
        >
          <RefreshCcw size={16} />
          A.I Match Update
          {newAIMatchesCount > 0 && (
            <Badge variant="destructive" className="ml-2 text-xs px-2 py-0">
              {newAIMatchesCount}
            </Badge>
          )}
        </Button>
      </div>
    </div>
  );
};

export default NotificationTabs;
