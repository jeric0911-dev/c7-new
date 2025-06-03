
import { Play, Heart, MessageCircle } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

interface LifeUpdate {
  id: string;
  userId: string;
  userName: string;
  userImage: string;
  videoUrl: string;
  caption: string;
  timestamp: Date;
  likes: number;
  comments: number;
}

interface VideoGridProps {
  lifeUpdates: LifeUpdate[];
  onVideoClick: (index: number) => void;
}

const VideoGrid = ({ lifeUpdates, onVideoClick }: VideoGridProps) => {
  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {lifeUpdates.map((update, index) => (
        <div
          key={update.id}
          onClick={() => onVideoClick(index)}
          className="relative bg-secondary/20 rounded-lg border border-purple-500/30 overflow-hidden cursor-pointer hover:bg-secondary/30 transition-colors group"
        >
          {/* Video Thumbnail */}
          <div className="relative aspect-[9/16] bg-gradient-to-br from-purple-900/50 to-indigo-900/50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            <Play 
              size={48} 
              className="text-white/80 group-hover:text-white transition-colors drop-shadow-lg" 
              fill="currentColor"
            />
          </div>

          {/* User Info */}
          <div className="p-3">
            <div className="flex items-center gap-3 mb-2">
              <Avatar className="w-8 h-8">
                <AvatarImage src={update.userImage} alt={update.userName} />
                <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                  {update.userName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {update.userName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {formatTimeAgo(update.timestamp)}
                </p>
              </div>
            </div>

            {/* Caption */}
            <p className="text-sm text-foreground/90 line-clamp-2 mb-3">
              {update.caption}
            </p>

            {/* Engagement Stats */}
            <div className="flex items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-1">
                <Heart size={14} />
                <span className="text-xs">{update.likes}</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle size={14} />
                <span className="text-xs">{update.comments}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VideoGrid;
