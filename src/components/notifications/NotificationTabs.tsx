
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
        <TabsList className="grid w-full grid-cols-3 bg-secondary/20 gap-2 p-1">
          <TabsTrigger 
            value="all" 
            className="text-base font-semibold border border-purple-400/60 rounded-lg px-3 py-2 data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-300 data-[state=active]:border-purple-400"
          >
            All
            {getUnreadCount('all') > 0 && (
              <Badge variant="destructive" className="ml-1 text-xs px-1 py-0">
                {getUnreadCount('all')}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger 
            value="meetup" 
            className="text-base font-semibold rounded-lg px-4 py-2 data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-300"
          >
            Meetup
            {getUnreadCount('meetup') > 0 && (
              <Badge variant="destructive" className="ml-1 text-xs px-1 py-0">
                {getUnreadCount('meetup')}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger 
            value="message" 
            className="text-base font-semibold rounded-lg px-4 py-2 data-[state=active]:bg-purple-600/20 data-[state=active]:text-purple-300"
          >
            Messages
            {getUnreadCount('message') > 0 && (
              <Badge variant="destructive" className="ml-1 text-xs px-1 py-0">
                {getUnreadCount('message')}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* A.I Match Update Button */}
      <div className="mt-6">
        <Button
          onClick={handleAIMatchUpdate}
          variant="outline"
          className="w-full bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border-purple-500/60 text-white hover:bg-gradient-to-r hover:from-purple-800/50 hover:to-indigo-800/50 hover:border-purple-400 flex items-center gap-3 py-3 text-base font-semibold rounded-xl shadow-lg shadow-purple-500/10 transition-all duration-300"
        >
          <RefreshCcw size={18} />
          A.I Match Update
          {newAIMatchesCount > 0 && (
            <Badge variant="destructive" className="ml-auto text-xs px-2 py-1">
              {newAIMatchesCount}
            </Badge>
          )}
        </Button>
      </div>
    </div>
  );
};

export default NotificationTabs;
