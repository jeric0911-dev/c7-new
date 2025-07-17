
import { useState } from 'react';
import { Heart, MoreVertical, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

interface Profile {
  id: string;
  name: string;
  profession: string;
  mission: string;
  image: string;
}

interface ProfileCardProps {
  profile: Profile;
  isFavorite: boolean;
  onToggleFavorite: (profileId: string) => void;
  onMessage: (profile: Profile) => void;
  onMeetupRequest: (profile: Profile) => void;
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

  const handleViewProfile = () => {
    navigate(`/profile/${profile.id}`);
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
    <Card className="bg-card border-border backdrop-blur-sm max-w-md mx-auto">
      <CardContent className="p-4">
        <div className="mb-4">
          <div className="flex items-start gap-4 mb-3">
            <div className="relative flex-shrink-0">
              <Avatar
                className="w-16 h-16 cursor-pointer hover:opacity-80 transition-opacity"
                onClick={handleViewProfile}
              >
                <AvatarImage src={profile.image} />
                <AvatarFallback className="bg-muted text-muted-foreground">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-card-foreground font-semibold text-lg cursor-pointer hover:text-purple-400 transition-colors" onClick={handleViewProfile}>
                    {profile.name}
                  </h3>
                  <p className="text-purple-400 mb-2">{profile.profession}</p>
                </div>

                {/* 3-dot menu */}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-400 hover:text-white p-1 flex-shrink-0"
                    >
                      <MoreVertical size={16} />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-48 p-1">
                    <div className="flex flex-col">
                      <Button
                        variant="ghost"
                        className="justify-start text-left h-auto p-2 text-sm"
                        onClick={handleViewProfile}
                      >
                        <User size={16} className="mr-2" />
                        View Profile
                      </Button>
                      <Button
                        variant="ghost"
                        className="justify-start text-left h-auto p-2 text-sm"
                        onClick={handleReportAbuse}
                      >
                        Report Abuse or Block
                      </Button>
                      <Button
                        variant="ghost"
                        className="justify-start text-left h-auto p-2 text-sm text-red-600 hover:text-red-600"
                        onClick={handleBlock}
                      >
                        Block User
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
            </div>
          </div>

          {/* Mission statement flows under the entire top section */}
          <p className="text-sm text-zinc-50">{profile.mission}</p>
        </div>

        <div className="flex gap-4 justify-center">
          <Button size="sm" variant="outline" className="flex-1 bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent font-bold" onClick={handleMessage}>
            Message
          </Button>
          <Button size="sm" variant="outline" className="flex-1 bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent font-bold" onClick={handleMeetupRequest}>
            Meetup Request
          </Button>
          <Button size="sm" variant="outline" className="bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent px-2" onClick={() => onToggleFavorite(profile.id)}>
            <Heart size={25} fill={isFavorite ? '#a855f7' : 'none'} className={isFavorite ? 'text-purple-500' : ''} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileCard;
