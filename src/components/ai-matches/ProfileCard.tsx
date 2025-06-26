
import { Heart, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

interface Profile {
  id: string;
  name: string;
  profession: string;
  mission: string;
  image: string;
  matchKeywords: string[];
}

interface ProfileCardProps {
  profile: Profile;
  isFavorite: boolean;
  onToggleFavorite: (profileId: string, profileName: string) => void;
  onMessage: (profileName: string) => void;
  onMeetupRequest: (profileName: string) => void;
  isAdmin?: boolean;
}

const ProfileCard = ({ 
  profile, 
  isFavorite, 
  onToggleFavorite, 
  onMessage, 
  onMeetupRequest,
  isAdmin = false
}: ProfileCardProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleReportAbuse = () => {
    navigate(`/report-abuse/${profile.id}`, { 
      state: { 
        profile: profile 
      }
    });
  };

  const handleMessage = () => {
    navigate('/direct-message', {
      state: { 
        contact: {
          id: profile.id,
          name: profile.name,
          profession: profile.profession,
          image: profile.image,
          mission: profile.mission
        }
      }
    });
  };

  const handleMeetupRequest = () => {
    navigate('/meetup-request', {
      state: { 
        contact: {
          id: profile.id,
          name: profile.name,
          profession: profile.profession,
          image: profile.image,
          mission: profile.mission
        }
      }
    });
  };

  const handleBlock = () => {
    toast({
      title: "User Blocked",
      description: `${profile.name} has been blocked.`,
    });
  };

  const handleRemoveUser = () => {
    toast({
      title: "User Removed",
      description: `${profile.name} has been removed from the event.`,
    });
  };

  return (
    <Card className="bg-card border-border backdrop-blur-sm">
      <CardContent className="p-4">
        <div className="flex items-start gap-4 mb-4">
          <div className="relative">
            <Avatar className="w-16 h-16">
              <AvatarImage src={profile.image} />
              <AvatarFallback className="bg-muted text-muted-foreground">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-card-foreground font-semibold text-lg">{profile.name}</h3>
                <p className="mb-2 text-violet-300">{profile.profession}</p>
                <p className="text-sm mb-2 text-zinc-50">{profile.mission}</p>
              </div>
              
              {/* 3-dot menu */}
              <Popover>
                <PopoverTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-gray-400 hover:text-white p-1"
                  >
                    <MoreVertical size={16} />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-48 p-1">
                  <div className="flex flex-col">
                    <Button
                      variant="ghost"
                      className="justify-start text-left h-auto p-2 text-sm"
                      onClick={handleReportAbuse}
                    >
                      Report Abuse or Block
                    </Button>
                    {isAdmin && (
                      <Button
                        variant="ghost"
                        className="justify-start text-left h-auto p-2 text-sm text-red-600 hover:text-red-600"
                        onClick={handleRemoveUser}
                      >
                        Remove User
                      </Button>
                    )}
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            
            {/* Match Keywords */}
            <div className="flex flex-wrap gap-1">
              {profile.matchKeywords.map((keyword, index) => (
                <span 
                  key={index} 
                  className="inline-block px-2 py-1 text-xs bg-purple-600/20 rounded-full border border-purple-600/30 text-purple-200"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            size="sm" 
            variant="outline" 
            className="flex-1 bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent font-bold" 
            onClick={handleMessage}
          >
            Message
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            className="flex-1 bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent font-bold" 
            onClick={handleMeetupRequest}
          >
            Meetup Request
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            className="bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent px-2" 
            onClick={() => onToggleFavorite(profile.id, profile.name)}
          >
            <Heart 
              size={12} 
              fill={isFavorite ? '#a855f7' : 'none'} 
              className={isFavorite ? 'text-purple-500' : ''} 
            />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileCard;
