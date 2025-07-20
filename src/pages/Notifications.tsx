import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import FooterNavigation from '@/components/FooterNavigation';
import ProfilePictureModal from '@/components/ProfilePictureModal';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, User, Check, X, MoreHorizontal, Flag, UserX, Trash2, RefreshCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Notification } from '@/types/notification';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import FloatingQRButton from '@/components/FloatingQRButton';

// NotificationHeader Component
const NotificationHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="p-4 sm:p-6 pb-4">
      <div className="flex items-center gap-3">
        <Button variant="ghost" onClick={() => navigate(-1)} className="text-gray-400 hover:text-white p-2">
          <ArrowLeft size={24} />
        </Button>
        <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          Notifications
        </h1>
      </div>
    </div>
  );
};

// NotificationTabs Component
interface NotificationTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  notifications: Notification[];
  onAIMatchUpdate: () => void;
}

const NotificationTabs = ({ activeTab, onTabChange, notifications, onAIMatchUpdate }: NotificationTabsProps) => {
  const getUnreadCount = (type: string) => {
    if (type === 'all') return notifications.filter(n => !n.isRead).length;
    return notifications.filter(n => n.type === type && !n.isRead).length;
  };

  // Mock count for new AI matches - in real app this would come from your match service
  const newAIMatchesCount = 3;

  return (
    <div className="px-4 sm:px-6">
      <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-3 gap-2 p-1 bg-secondary/20 rounded-lg">
          <TabsTrigger
            value="all"
            className="text-base font-semibold border border-purple-400/60 rounded-lg px-3 py-2 data-[state=active]:bg-purple-600 data-[state=active]:text-purple-300 data-[state=active]:border-purple-400">
            All
          </TabsTrigger>
          <TabsTrigger
            value="meetup"
            className="text-base font-semibold rounded-lg px-4 py-2 data-[state=active]:bg-purple-600 data-[state=active]:text-purple-300">
            Meetup
            {getUnreadCount('meetup') > 0 && (
              <Badge className="ml-1 text-xs px-1 py-0 bg-purple-600 text-white hover:bg-purple-700">
                {getUnreadCount('meetup')}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger
            value="message"
            className="text-base font-semibold rounded-lg px-4 py-2 data-[state=active]:bg-purple-600 data-[state=active]:text-purple-300">
            Messages
            {getUnreadCount('message') > 0 && (
              <Badge className="ml-1 text-xs px-1 py-0 bg-purple-600 text-white hover:bg-purple-700">
                {getUnreadCount('message')}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* A.I Match Update Button */}
      <div className="mt-6">
        <Button
          onClick={onAIMatchUpdate}
          variant="outline"
          className="w-full bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border-purple-500 text-white hover:bg-gradient-to-r hover:from-purple-800/50 to-indigo-800/50 hover:border-purple-400 flex items-center gap-3 py-3 text-base font-semibold rounded-xl shadow-lg shadow-purple-500/10 transition-all duration-300">
          <RefreshCcw size={18} />
          A.I Match Update
          {newAIMatchesCount > 0 && (
            <Badge className="ml-auto text-xs px-2 py-1 bg-purple-600 text-white hover:bg-purple-700">
              {newAIMatchesCount}
            </Badge>
          )}
        </Button>
      </div>
    </div>
  );
};

// NotificationCard Component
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
  const { toast } = useToast();
  const navigate = useNavigate();

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const getNotificationTitle = (type: string) => {
    switch (type) {
      case 'meetup':
        return 'Meetup';
      case 'message':
        return 'Message';
      case 'ai-match':
        return 'A.I Match Update';
      case 'event-news':
        return 'Event News';
      default:
        return 'Notification';
    }
  };

  const truncateMission = (mission: string, maxLength: number = 80) => {
    if (mission.length <= maxLength) return mission;
    return mission.substring(0, maxLength) + '...';
  };

  const handleReport = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({
      title: "User Reported",
      description: `${notification.name} has been reported`,
    });
  };

  const handleBlock = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({
      title: "User Blocked",
      description: `${notification.name} has been blocked`,
    });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({
      title: "Notification Deleted",
      description: `Notification from ${notification.name} has been deleted`,
    });
  };

  return (
    <div
      onClick={() => onTap(notification.id)}
      className={cn(
        "p-3 rounded-lg border cursor-pointer transition-colors",
        isSelected
          ? "bg-purple-900/30 border-purple-50/50"
          : "bg-black/40 border-purple-800/30 hover:bg-purple-900",
        !notification.isRead && "border-l-4 border-purple-400"
      )}
    >
      <div className="flex items-start gap-3">
        <Avatar
          className="w-10 h-10 flex-shrink-0pointer"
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
              <span className="text-xs text-purple-400">
                {getNotificationTitle(notification.type)}
              </span>
              <span className="text-xs text-purple-300">
                {formatTimestamp(notification.timestamp)}
              </span>
              <ContextMenu>
                <ContextMenuTrigger asChild>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={(e) => e.stopPropagation()}
                    className="h-6 w-6 text-purple-400 hover:text-purple-200 hover:bg-purple-800/50"
                  >
                    <MoreHorizontal size={14} />
                  </Button>
                </ContextMenuTrigger>
                <ContextMenuContent className="bg-black border-purple-800/50 z-50">
                  <ContextMenuItem
                    onClick={handleReport}
                    className="text-purple-200 hover:bg-purple-900/50"
                  >
                    <Flag size={14} className="mr-2" />
                    Report
                  </ContextMenuItem>
                  <ContextMenuItem
                    onClick={handleBlock}
                    className="text-purple-200 hover:bg-purple-900/50"
                  >
                    <UserX size={14} className="mr-2" />
                    Block
                  </ContextMenuItem>
                  <ContextMenuItem
                    onClick={handleDelete}
                    className="text-red-400 hover:bg-red-900/50"
                  >
                    <Trash2 size={14} className="mr-2" />
                    Delete
                  </ContextMenuItem>
                </ContextMenuContent>
              </ContextMenu>
            </div>
          </div>
          <p className="font-medium mb-1 text-purple-200 text-sm">
            {notification.profession}
          </p>
          <div
            className="text-white leading-relaxed text-sm cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              if (notification.mission.length > 80) {
                onToggleExpansion(notification.id);
              }
            }}
          >
            {isExpanded ? (
              <span>{notification.mission}</span>
            ) : (
              <span>
                {truncateMission(notification.mission)}
                {notification.mission.length > 80 && (
                  <span className="text-purple-400 hover:underline ml-1">
                    ...
                  </span>
                )}
              </span>
            )}
          </div>

          {/* Accept/Decline buttons for meetup requests */}
          {notification.type === 'meetup' && (
            <div className="flex gap-2 mt-3">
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
          )}
        </div>
      </div>
    </div>
  );
};

// NotificationsList Component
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

// Main Notifications Component
const Notifications = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [expandedMissions, setExpandedMissions] = useState<string[]>([]);
  const [declinedMeetups, setDeclinedMeetups] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);
  const [profileModalState, setProfileModalState] = useState<{
    isOpen: boolean;
    imageSrc?: string;
    name: string;
  }>({
    isOpen: false,
    name: ''
  });

  //Load notifications from localStorage
  useEffect(() => {
    if (!user) return;

    const loadNotifications = async () => {
      try {
        // Load notifications from Supabase database
        const { data: storedNotifications, error } = await supabase
          .from('notifications')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });

        if (error) throw error;

        // Transform notifications to Notification format
        const userNotifications = await Promise.all(
          (storedNotifications || []).map(async (notification: any) => {
            let userImage = notification.data?.sender_image || '/placeholder.svg';
            // If it's a message or meetup request notification and we don't have an image, try to fetch it
            if ((notification.type === 'new_message' || notification.type === 'new_meetup_request') && notification.data?.sender_id && (!userImage || userImage === '/placeholder.svg')) {
              try {
                const { data: profileData } = await supabase
                  .from('profiles')
                  .select('photo')
                  .eq('id', notification.data.sender_id)
                  .single();

                if (profileData?.photo) {
                  userImage = profileData.photo;
                }
              } catch (error) {
                console.log('Could not fetch user image for notification:', error);
              }
            }

            // Map notification type for display
            let displayType = notification.type;
            if (notification.type === 'new_message') displayType = 'message';
            if (notification.type === 'new_meetup_request') displayType = 'meetup';
            if (notification.type === 'admin_reply') displayType = 'message';

            const transformedNotification: Notification = {
              id: notification.id,
              type: displayType,
              name: notification.type === 'admin_reply' ? 'Admin Response' : (notification.data?.sender_name || notification.title || 'Unknown User'),
              profession: notification.type === 'admin_reply' ? 'C7Link Administrator' : (notification.data?.sender_profession || 'Professional'),
              mission: notification.message || notification.data?.full_message || 'No message content',
              image: notification.type === 'admin_reply' ? '/placeholder.svg' : userImage,
              timestamp: new Date(notification.created_at),
              isRead: notification.read || false,
              // Add additional data for message notifications
              messageData: (notification.type === 'new_message' || notification.type === 'admin_reply')
                ? {
                  sender_id: notification.data?.sender_id || 'admin',
                  sender_name: notification.type === 'admin_reply' ? 'Admin Response' : notification.data?.sender_name,
                  message_id: notification.data?.message_id,
                  full_message: notification.data?.full_message || notification.message
                }
                : undefined
            };

            return transformedNotification;
          })
        );

        // Sort by timestamp
        const sortedNotifications = userNotifications.sort((a: Notification, b: Notification) => b.timestamp.getTime() - a.timestamp.getTime());
        setNotifications(sortedNotifications);
      } catch (error) {
        console.error('Error loading notifications:', error);
        // Fallback to mock data if there's an error
        setNotifications(getMockNotifications());
      }
    };

    loadNotifications();

    // Set up interval to check for new notifications
    const interval = setInterval(loadNotifications, 5000); // Check every 5 seconds

    return () => clearInterval(interval);
  }, [user]);

  // Mock notifications as fallback
  const getMockNotifications = (): Notification[] => [
    {
      id: '1',
      type: 'meetup',
      name: 'Sarah Chen',
      profession: 'Software Developer',
      mission: 'Passionate about creating innovative solutions that bridge the gap between technology and human needs. I believe in building software that makes a meaningful impact on people\'s lives and helps solve real-world problems.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
      timestamp: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
      isRead: false
    },
    {
      id: '2',
      type: 'message',
      name: 'Alex Rodriguez',
      profession: 'Product Designer',
      mission: 'Dedicated to crafting user experiences that are both beautiful and functional. I focus on understanding user needs and translating them into intuitive design solutions that drive engagement.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      isRead: false
    },
    {
      id: '3',
      type: 'ai-match',
      name: 'Maria Garcia',
      profession: 'Data Scientist',
      mission: 'Leveraging data to uncover insights that drive business decisions and create value. I specialize in machine learning algorithms and statistical analysis to solve complex problems.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      isRead: true
    }
  ];

  const handleNotificationTap = (notificationId: string) => {
    setSelectedNotifications(prev =>
      prev.includes(notificationId)
        ? prev.filter(id => id !== notificationId)
        : [...prev, notificationId]
    );
  };

  const handleProfileClick = (imageSrc: string, name: string) => {
    setProfileModalState({
      isOpen: true,
      imageSrc,
      name
    });
  };

  const handleAcceptMeetup = (notificationId: string, name: string) => {
    console.log('Accepting meetup request from:', name);
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
      navigate('/meetup-confirmation', {
        state: {
          notification: notification
        }
      });
    }
  };

  const handleDeclineMeetup = (notificationId: string, name: string) => {
    console.log('Declining meetup request from:', name);
    setDeclinedMeetups(prev => [...prev, notificationId]);
    toast({
      title: "Meetup Declined",
      description: `You declined the meetup request from ${name}`,
    });
  };

  const toggleMissionExpansion = (notificationId: string) => {
    setExpandedMissions(prev =>
      prev.includes(notificationId)
        ? prev.filter(id => id !== notificationId)
        : [...prev, notificationId]
    );
  };

  const handlePlayAudio = (notificationId: string, audioUrl?: string) => {
    // Stop any currently playing audio
    if (playingAudio) {
      // This would stop the current audio
      setPlayingAudio(null);
    }

    if (audioUrl) {
      setPlayingAudio(notificationId);
      // This would start playing the audio
      console.log('Playing audio for notification:', notificationId, audioUrl);
    }
  };

  const markNotificationAsRead = async (notificationId: string) => {
    try {
      // Update notification in Supabase database
      const { error } = await supabase
        .from('notifications')
        .update({ read: true })
        .eq('id', notificationId)
        .eq('user_id', user?.id);

      if (error) throw error;

      // Update local state
      setNotifications(prev =>
        prev.map(notification =>
          notification.id === notificationId
            ? { ...notification, isRead: true }
            : notification
        )
      );
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const handleTabChange = (newTab: string) => {
    setActiveTab(newTab);
    // Clear selections when changing tabs
    setSelectedNotifications([]);
  };

  const handleAIMatchUpdate = () => {
    toast({
      title: "AI Match Update",
      description: "Checking for new AI matches...",
    });
    // This would typically trigger a refresh of AI matches
    console.log('Checking for new AI matches...');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-20">
      {/* Header */}
      <NotificationHeader />

      {/* Filter Tabs */}
      <NotificationTabs
        activeTab={activeTab}
        onTabChange={handleTabChange}
        notifications={notifications}
        onAIMatchUpdate={handleAIMatchUpdate}
      />

      {/* Main Content */}
      <NotificationsList
        activeTab={activeTab}
        notifications={notifications}
        selectedNotifications={selectedNotifications}
        expandedMissions={expandedMissions}
        declinedMeetups={declinedMeetups}
        playingAudio={playingAudio}
        onNotificationTap={handleNotificationTap}
        onProfileClick={handleProfileClick}
        onToggleExpansion={toggleMissionExpansion}
        onPlayAudio={handlePlayAudio}
        onAcceptMeetup={handleAcceptMeetup}
        onDeclineMeetup={handleDeclineMeetup}
        onMarkAsRead={markNotificationAsRead}
      />

      {/* Profile Picture Modal */}
      <ProfilePictureModal
        isOpen={profileModalState.isOpen}
        onClose={() => setProfileModalState({ isOpen: false, name: '' })}
        imageSrc={profileModalState.imageSrc}
        name={profileModalState.name}
      />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <FooterNavigation />

      {/* Floating QR Scanner Button */}
      <FloatingQRButton />
    </div>
  );
};

export default Notifications;
