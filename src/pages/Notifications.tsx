import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { ArrowLeft, User, MessageSquare, Users, Heart, Newspaper, Check, X, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import FooterNavigation from '@/components/FooterNavigation';
import ProfilePictureModal from '@/components/ProfilePictureModal';
import { useToast } from '@/hooks/use-toast';

interface Notification {
  id: string;
  type: 'meetup' | 'message' | 'ai-match' | 'event-news';
  name: string;
  profession: string;
  mission: string;
  image: string;
  timestamp: Date;
  isRead: boolean;
  hasAudio?: boolean;
  audioUrl?: string;
}

const Notifications = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [expandedMissions, setExpandedMissions] = useState<string[]>([]);
  const [declinedMeetups, setDeclinedMeetups] = useState<string[]>([]);
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);
  const [profileModalState, setProfileModalState] = useState<{
    isOpen: boolean;
    imageSrc?: string;
    name: string;
  }>({
    isOpen: false,
    name: ''
  });

  // Mock notification data
  const notifications: Notification[] = [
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
      isRead: false,
      hasAudio: true,
      audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav'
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
    },
    {
      id: '4',
      type: 'meetup',
      name: 'David Kim',
      profession: 'Marketing Manager',
      mission: 'Building brand stories that resonate with audiences and drive meaningful connections. I believe in the power of authentic communication to create lasting relationships between brands and customers.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      isRead: true
    },
    {
      id: '5',
      type: 'event-news',
      name: 'Tech Conference 2024',
      profession: 'Event Organizer',
      mission: 'Join us for the biggest tech conference of the year! Network with industry leaders, attend cutting-edge workshops, and discover the latest innovations in technology.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=150&h=150&fit=crop&crop=face',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      isRead: false
    },
    {
      id: '6',
      type: 'event-news',
      name: 'Design Workshop',
      profession: 'Workshop Host',
      mission: 'Learn the fundamentals of modern UI/UX design in this hands-on workshop. Perfect for beginners and intermediate designers looking to enhance their skills.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop&crop=face',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
      isRead: true,
      hasAudio: true,
      audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav'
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

  const handlePlayAudio = (notificationId: string, audioUrl?: string) => {
    if (!audioUrl) return;
    
    console.log('Playing audio for notification:', notificationId);
    setPlayingAudio(notificationId);
    
    // Create audio element and play
    const audio = new Audio(audioUrl);
    audio.play().catch(error => {
      console.error('Error playing audio:', error);
      toast({
        title: "Audio Error",
        description: "Could not play the audio message",
        variant: "destructive"
      });
    });
    
    audio.onended = () => {
      setPlayingAudio(null);
    };
    
    audio.onerror = () => {
      setPlayingAudio(null);
      toast({
        title: "Audio Error",
        description: "Could not play the audio message",
        variant: "destructive"
      });
    };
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'meetup':
        return <Users size={16} className="text-green-500" />;
      case 'message':
        return <MessageSquare size={16} className="text-blue-500" />;
      case 'ai-match':
        return <Heart size={16} className="text-pink-500" />;
      case 'event-news':
        return <Newspaper size={16} className="text-orange-500" />;
      default:
        return <User size={16} className="text-gray-500" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'meetup':
        return 'Meetup Request';
      case 'message':
        return 'Direct Message';
      case 'ai-match':
        return 'AI Match';
      case 'event-news':
        return 'Event News';
      default:
        return 'Notification';
    }
  };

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

  const truncateMission = (mission: string, maxLength: number = 80) => {
    if (mission.length <= maxLength) return mission;
    return mission.substring(0, maxLength) + '...';
  };

  const getFilteredNotifications = () => {
    if (activeTab === 'all') return notifications;
    return notifications.filter(notification => notification.type === activeTab);
  };

  const getUnreadCount = (type: string) => {
    if (type === 'all') return notifications.filter(n => !n.isRead).length;
    return notifications.filter(n => n.type === type && !n.isRead).length;
  };

  const renderNotificationCard = (notification: Notification) => {
    const isExpanded = expandedMissions.includes(notification.id);
    const shouldShowMore = notification.mission.length > 80;
    const isDeclined = declinedMeetups.includes(notification.id);
    const isPlayingThisAudio = playingAudio === notification.id;

    return (
      <div
        key={notification.id}
        onClick={() => handleNotificationTap(notification.id)}
        className={cn(
          "p-3 rounded-lg border cursor-pointer transition-colors",
          selectedNotifications.includes(notification.id)
            ? "bg-secondary/30 border-primary/50"
            : "bg-secondary/10 border-border hover:bg-secondary/20",
          !notification.isRead && "border-l-4",
          notification.type === 'meetup' && !notification.isRead && "border-l-green-500",
          notification.type === 'message' && !notification.isRead && "border-l-blue-500",
          notification.type === 'ai-match' && !notification.isRead && "border-l-pink-500",
          notification.type === 'event-news' && !notification.isRead && "border-l-orange-500"
        )}
      >
        <div className="flex items-start gap-3">
          <Avatar 
            className="w-10 h-10 flex-shrink-0 cursor-pointer" 
            onClick={(e) => {
              e.stopPropagation();
              handleProfileClick(notification.image, notification.name);
            }}
          >
            <AvatarImage src={notification.image} alt={notification.name} />
            <AvatarFallback className="bg-muted text-muted-foreground">
              <User size={16} />
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-white text-sm">{notification.name}</h3>
                {notification.hasAudio && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePlayAudio(notification.id, notification.audioUrl);
                    }}
                    className={cn(
                      "h-6 w-6 p-0 rounded-full",
                      isPlayingThisAudio 
                        ? "bg-purple-600 text-white" 
                        : "bg-purple-800/50 text-purple-300 hover:bg-purple-700/70"
                    )}
                    disabled={isPlayingThisAudio}
                  >
                    <Play size={12} />
                  </Button>
                )}
              </div>
              <span className="text-xs text-muted-foreground flex-shrink-0">
                {formatTimestamp(notification.timestamp)}
              </span>
            </div>
            <p className={cn(
              "font-medium mb-1 text-white",
              "text-sm"
            )}>
              {notification.profession}
            </p>
            <div 
              className="text-white leading-relaxed text-sm cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                if (shouldShowMore) {
                  toggleMissionExpansion(notification.id);
                }
              }}
            >
              {isExpanded ? (
                <span>{notification.mission}</span>
              ) : (
                <span>
                  {truncateMission(notification.mission)}
                  {shouldShowMore && (
                    <span className="text-primary hover:underline ml-1">more...</span>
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
                    handleAcceptMeetup(notification.id, notification.name);
                  }}
                  disabled={isDeclined}
                  className={cn(
                    "flex-1",
                    isDeclined 
                      ? "bg-gray-500 hover:bg-gray-500 text-gray-300 cursor-not-allowed" 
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
                    handleDeclineMeetup(notification.id, notification.name);
                  }}
                  disabled={isDeclined}
                  className={cn(
                    "flex-1",
                    isDeclined 
                      ? "bg-gray-500 hover:bg-gray-500 text-gray-300 cursor-not-allowed"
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-20">
      {/* Header */}
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center gap-3 sm:gap-4 mb-6">
          <Button variant="ghost" onClick={() => navigate('/')} className="text-gray-400 hover:text-white p-2">
            <ArrowLeft size={24} />
          </Button>
          <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Notifications
          </h1>
        </div>

        {/* Filter Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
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

      {/* Main Content */}
      <div className="px-4 sm:px-6 pb-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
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
    </div>
  );
};

export default Notifications;
