
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, User, MessageSquare, Users, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface Notification {
  id: string;
  type: 'meetup' | 'message' | 'ai-match';
  name: string;
  profession: string;
  mission: string;
  image: string;
  timestamp: Date;
  isRead: boolean;
}

const Notifications = () => {
  const navigate = useNavigate();
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([]);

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
    }
  ];

  const handleNotificationTap = (notificationId: string) => {
    setSelectedNotifications(prev => 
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

  const groupedNotifications = notifications.reduce((acc, notification) => {
    if (!acc[notification.type]) {
      acc[notification.type] = [];
    }
    acc[notification.type].push(notification);
    return acc;
  }, {} as Record<string, Notification[]>);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark">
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
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 pb-6 space-y-6">
        {/* Meetup Requests */}
        {groupedNotifications.meetup && (
          <Card className="bg-card border-border backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-card-foreground text-lg flex items-center gap-2">
                <Users size={20} className="text-green-500" />
                Meetup Requests
                {groupedNotifications.meetup.filter(n => !n.isRead).length > 0 && (
                  <Badge variant="destructive" className="text-xs">
                    {groupedNotifications.meetup.filter(n => !n.isRead).length}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {groupedNotifications.meetup.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => handleNotificationTap(notification.id)}
                  className={cn(
                    "p-3 rounded-lg border cursor-pointer transition-colors",
                    selectedNotifications.includes(notification.id)
                      ? "bg-secondary/30 border-primary/50"
                      : "bg-secondary/10 border-border hover:bg-secondary/20",
                    !notification.isRead && "border-l-4 border-l-green-500"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="w-10 h-10 flex-shrink-0">
                      <AvatarImage src={notification.image} alt={notification.name} />
                      <AvatarFallback className="bg-muted text-muted-foreground">
                        <User size={16} />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-foreground text-sm">{notification.name}</h3>
                        <span className="text-xs text-muted-foreground flex-shrink-0">
                          {formatTimestamp(notification.timestamp)}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-green-400 mb-1">{notification.profession}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {truncateMission(notification.mission)}
                        {notification.mission.length > 80 && (
                          <span className="text-primary cursor-pointer hover:underline ml-1">more...</span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Direct Messages */}
        {groupedNotifications.message && (
          <Card className="bg-card border-border backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-card-foreground text-lg flex items-center gap-2">
                <MessageSquare size={20} className="text-blue-500" />
                Direct Messages
                {groupedNotifications.message.filter(n => !n.isRead).length > 0 && (
                  <Badge variant="destructive" className="text-xs">
                    {groupedNotifications.message.filter(n => !n.isRead).length}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {groupedNotifications.message.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => handleNotificationTap(notification.id)}
                  className={cn(
                    "p-3 rounded-lg border cursor-pointer transition-colors",
                    selectedNotifications.includes(notification.id)
                      ? "bg-secondary/30 border-primary/50"
                      : "bg-secondary/10 border-border hover:bg-secondary/20",
                    !notification.isRead && "border-l-4 border-l-blue-500"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="w-10 h-10 flex-shrink-0">
                      <AvatarImage src={notification.image} alt={notification.name} />
                      <AvatarFallback className="bg-muted text-muted-foreground">
                        <User size={16} />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-foreground text-sm">{notification.name}</h3>
                        <span className="text-xs text-muted-foreground flex-shrink-0">
                          {formatTimestamp(notification.timestamp)}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-blue-400 mb-1">{notification.profession}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {truncateMission(notification.mission)}
                        {notification.mission.length > 80 && (
                          <span className="text-primary cursor-pointer hover:underline ml-1">more...</span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* AI Matches */}
        {groupedNotifications['ai-match'] && (
          <Card className="bg-card border-border backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-card-foreground text-lg flex items-center gap-2">
                <Heart size={20} className="text-pink-500" />
                AI Matches
                {groupedNotifications['ai-match'].filter(n => !n.isRead).length > 0 && (
                  <Badge variant="destructive" className="text-xs">
                    {groupedNotifications['ai-match'].filter(n => !n.isRead).length}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {groupedNotifications['ai-match'].map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => handleNotificationTap(notification.id)}
                  className={cn(
                    "p-3 rounded-lg border cursor-pointer transition-colors",
                    selectedNotifications.includes(notification.id)
                      ? "bg-secondary/30 border-primary/50"
                      : "bg-secondary/10 border-border hover:bg-secondary/20",
                    !notification.isRead && "border-l-4 border-l-pink-500"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="w-10 h-10 flex-shrink-0">
                      <AvatarImage src={notification.image} alt={notification.name} />
                      <AvatarFallback className="bg-muted text-muted-foreground">
                        <User size={16} />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-foreground text-sm">{notification.name}</h3>
                        <span className="text-xs text-muted-foreground flex-shrink-0">
                          {formatTimestamp(notification.timestamp)}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-pink-400 mb-1">{notification.profession}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {truncateMission(notification.mission)}
                        {notification.mission.length > 80 && (
                          <span className="text-primary cursor-pointer hover:underline ml-1">more...</span>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Notifications;
