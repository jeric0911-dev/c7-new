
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

interface EventProfileCardProps {
  profile: Profile;
  isFavorite: boolean;
  onToggleFavorite: (profileId: string, profileName: string) => void;
  isAdmin?: boolean;
}

const EventProfileCard = ({ profile, isFavorite, onToggleFavorite, isAdmin = false }: EventProfileCardProps) => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleReportAbuse = () => {
    navigate(`/report-abuse/${profile.id}`, {
      state: {
        profile: profile
      }
    });
  };

  const handleRemoveUser = () => {
    toast({
      title: "User Removed",
      description: `${profile.name} has been removed from the event.`,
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

  return (
    <Card className="bg-zinc-800/95 border-zinc-700/30 backdrop-blur-sm max-w-lg mx-auto rounded-2xl">
      <CardContent className="p-6">
        <div className="mb-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="relative flex-shrink-0">
              <Avatar
                className="w-16 h-16 cursor-pointer hover:opacity-80 transition-opacity"
                onClick={handleViewProfile}
              >
                <AvatarImage src={profile.image} />
                <AvatarFallback className="bg-zinc-600 text-white">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-xl cursor-pointer hover:text-purple-400 transition-colors" onClick={handleViewProfile}>
                    {profile.name}
                  </h3>
                  <p className="text-purple-400 mb-3 text-base">{profile.profession}</p>
                </div>

                {/* 3-dot menu */}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-400 hover:text-white p-1 flex-shrink-0"
                    >
                      <MoreVertical size={20} />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-48 p-1 bg-zinc-900 border-zinc-700">
                    <div className="flex flex-col">
                      <Button
                        variant="ghost"
                        className="justify-start text-left h-auto p-2 text-sm text-white hover:bg-zinc-800"
                        onClick={handleViewProfile}
                      >
                        <User size={16} className="mr-2" />
                        View Profile
                      </Button>
                      <Button
                        variant="ghost"
                        className="justify-start text-left h-auto p-2 text-sm text-white hover:bg-zinc-800"
                        onClick={handleReportAbuse}
                      >
                        Report Abuse or Block
                      </Button>
                      {isAdmin && (
                        <Button
                          variant="ghost"
                          className="justify-start text-left h-auto p-2 text-sm text-red-400 hover:text-red-300 hover:bg-zinc-800"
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
          <p className="text-white text-base leading-relaxed">{profile.mission}</p>
        </div>

        <div className="flex gap-4 justify-center">
          <Button 
            size="sm" 
            variant="outline" 
            className="flex-1 bg-transparent border-purple-400 text-white hover:bg-purple-950/20 font-medium py-3 rounded-2xl" 
            onClick={handleMessage}
          >
            Message
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            className="flex-1 bg-transparent border-purple-400 text-white hover:bg-purple-950/20 font-medium py-3 rounded-2xl" 
            onClick={handleMeetupRequest}
          >
            Meetup Request
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            className="bg-transparent border-purple-400 text-white hover:bg-purple-950/20 px-4 py-3 rounded-2xl" 
            onClick={() => onToggleFavorite(profile.id, profile.name)}
          >
            <Heart size={20} fill={isFavorite ? '#a855f7' : 'none'} className={isFavorite ? 'text-purple-500' : ''} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default EventProfileCard;
