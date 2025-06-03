
import { useState, useRef, useEffect } from 'react';
import { X, Heart, MessageCircle, Share, ChevronUp, ChevronDown, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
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

interface VideoPlayerProps {
  lifeUpdates: LifeUpdate[];
  currentIndex: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

const VideoPlayer = ({ lifeUpdates, currentIndex, onClose, onIndexChange }: VideoPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [liked, setLiked] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const currentUpdate = lifeUpdates[currentIndex];

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      onIndexChange(currentIndex - 1);
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    if (currentIndex < lifeUpdates.length - 1) {
      onIndexChange(currentIndex + 1);
      setIsPlaying(true);
    }
  };

  const handleLike = () => {
    setLiked(!liked);
    console.log('Like toggled for:', currentUpdate.userName);
  };

  const handleComment = () => {
    console.log('Comment on:', currentUpdate.userName);
  };

  const handleShare = () => {
    console.log('Share:', currentUpdate.userName);
  };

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
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      {/* Video Container */}
      <div className="relative w-full h-full max-w-md mx-auto">
        {/* Video */}
        <div className="relative w-full h-full bg-black flex items-center justify-center">
          {/* Placeholder for video since we don't have actual video URLs */}
          <div className="w-full h-full bg-gradient-to-br from-purple-900 to-indigo-900 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                {isPlaying ? (
                  <Pause size={32} className="text-white" />
                ) : (
                  <Play size={32} className="text-white" fill="currentColor" />
                )}
              </div>
              <p className="text-white/80 text-sm">Video Player</p>
              <p className="text-white/60 text-xs mt-1">{currentUpdate.userName}'s Life Update</p>
            </div>
          </div>
          
          {/* Play/Pause Overlay */}
          <div 
            className="absolute inset-0 flex items-center justify-center cursor-pointer"
            onClick={togglePlayPause}
          >
            {!isPlaying && (
              <div className="w-16 h-16 bg-black/50 rounded-full flex items-center justify-center">
                <Play size={24} className="text-white ml-1" fill="currentColor" />
              </div>
            )}
          </div>
        </div>

        {/* Close Button */}
        <Button
          onClick={onClose}
          variant="ghost"
          size="icon"
          className="absolute top-4 left-4 z-10 bg-black/50 text-white hover:bg-black/70 rounded-full"
        >
          <X size={24} />
        </Button>

        {/* Navigation Buttons */}
        {currentIndex > 0 && (
          <Button
            onClick={handlePrevious}
            variant="ghost"
            size="icon"
            className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 rounded-full"
          >
            <ChevronUp size={24} />
          </Button>
        )}

        {currentIndex < lifeUpdates.length - 1 && (
          <Button
            onClick={handleNext}
            variant="ghost"
            size="icon"
            className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/50 text-white hover:bg-black/70 rounded-full"
          >
            <ChevronDown size={24} />
          </Button>
        )}

        {/* User Info and Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
          <div className="flex items-end justify-between">
            {/* User Info and Caption */}
            <div className="flex-1 pr-4">
              <div className="flex items-center gap-3 mb-2">
                <Avatar className="w-10 h-10 border-2 border-white/20">
                  <AvatarImage src={currentUpdate.userImage} alt={currentUpdate.userName} />
                  <AvatarFallback className="bg-muted text-muted-foreground">
                    {currentUpdate.userName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-white font-medium">{currentUpdate.userName}</p>
                  <p className="text-white/70 text-sm">{formatTimeAgo(currentUpdate.timestamp)}</p>
                </div>
              </div>
              <p className="text-white text-sm leading-relaxed">{currentUpdate.caption}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col items-center gap-4">
              <Button
                onClick={handleLike}
                variant="ghost"
                size="icon"
                className="bg-black/30 text-white hover:bg-black/50 rounded-full"
              >
                <Heart 
                  size={24} 
                  className={liked ? 'text-red-500' : 'text-white'}
                  fill={liked ? 'currentColor' : 'none'}
                />
              </Button>
              <span className="text-white text-xs">{currentUpdate.likes + (liked ? 1 : 0)}</span>

              <Button
                onClick={handleComment}
                variant="ghost"
                size="icon"
                className="bg-black/30 text-white hover:bg-black/50 rounded-full"
              >
                <MessageCircle size={24} />
              </Button>
              <span className="text-white text-xs">{currentUpdate.comments}</span>

              <Button
                onClick={handleShare}
                variant="ghost"
                size="icon"
                className="bg-black/30 text-white hover:bg-black/50 rounded-full"
              >
                <Share size={24} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
