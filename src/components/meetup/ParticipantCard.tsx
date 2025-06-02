
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { User } from 'lucide-react';

interface ParticipantCardProps {
  title: string;
  name: string;
  profession: string;
  mission: string;
  image: string;
  timestamp?: Date;
  onProfileClick: (imageSrc: string, name: string) => void;
}

const ParticipantCard = ({ 
  title, 
  name, 
  profession, 
  mission, 
  image, 
  timestamp, 
  onProfileClick 
}: ParticipantCardProps) => {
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

  return (
    <div className="space-y-4">
      <h3 className={`font-semibold ${title.includes('Requesting') ? 'text-purple-400' : 'text-indigo-400'}`}>
        {title}
      </h3>
      <div className="flex items-start gap-4">
        <Avatar 
          className="w-16 h-16 flex-shrink-0 cursor-pointer" 
          onClick={() => onProfileClick(image, name)}
        >
          <AvatarImage src={image} alt={name} />
          <AvatarFallback className="bg-muted text-muted-foreground">
            <User size={24} />
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-white mb-1">{name}</h2>
          <p className="text-lg font-medium text-white mb-2">{profession}</p>
          {timestamp && (
            <p className="text-sm text-muted-foreground">
              Requested {formatTimestamp(timestamp)}
            </p>
          )}
        </div>
      </div>
      <div className="space-y-2">
        <h4 className="font-medium text-white">Mission Statement</h4>
        <p className="text-white text-sm leading-relaxed">
          {mission}
        </p>
      </div>
    </div>
  );
};

export default ParticipantCard;
