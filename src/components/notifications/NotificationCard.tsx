
import { useState } from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { User, Check, X, MoreHorizontal, Flag, UserX, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Notification } from '@/types/notification';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';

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
  const shouldShowMore = notification.mission.length > 80;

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
          ? "bg-purple-900/30 border-purple-500/50"
          : "bg-black/40 border-purple-800/30 hover:bg-purple-900/20",
        !notification.isRead && "border-l-4 border-l-purple-400"
      )}
    >
      <div className="flex items-start gap-3">
        <Avatar 
          className="w-10 h-10 flex-shrink-0 cursor-pointer" 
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
              <span className="text-xs text-purple-400 font-medium">
                {getNotificationTitle(notification.type)}
              </span>
              <span className="text-xs text-purple-300 flex-shrink-0">
                {formatTimestamp(notification.timestamp)}
              </span>
              <ContextMenu>
                <ContextMenuTrigger asChild>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={(e) => e.stopPropagation()}
                    className="h-6 w-6 p-0 text-purple-400 hover:text-purple-200 hover:bg-purple-800/50"
                  >
                    <MoreHorizontal size={14} />
                  </Button>
                </ContextMenuTrigger>
                <ContextMenuContent className="bg-black border-purple-800/50 z-50">
                  <ContextMenuItem 
                    onClick={handleReport}
                    className="text-purple-200 hover:bg-purple-900/50 cursor-pointer"
                  >
                    <Flag size={14} className="mr-2" />
                    Report
                  </ContextMenuItem>
                  <ContextMenuItem 
                    onClick={handleBlock}
                    className="text-purple-200 hover:bg-purple-900/50 cursor-pointer"
                  >
                    <UserX size={14} className="mr-2" />
                    Block
                  </ContextMenuItem>
                  <ContextMenuItem 
                    onClick={handleDelete}
                    className="text-red-400 hover:bg-red-900/50 cursor-pointer"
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

export default NotificationCard;
