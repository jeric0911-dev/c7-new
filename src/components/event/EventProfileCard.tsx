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
    <Card className="bg-gray-900/95 border-gray-700/20 backdrop-blur-sm max-w-lg mx-auto rounded-3xl shadow-xl">
      <CardContent className="p-8">
        <div className="mb-8">
          <div className="flex items-start gap-5 mb-6">
            <div className="relative flex-shrink-0">
              <Avatar
                className="w-20 h-20 cursor-pointer hover:opacity-80 transition-opacity border-2 border-gray-600/30"
                onClick={handleViewProfile}
              >
                <AvatarImage src={profile.image} />
                <AvatarFallback className="bg-gray-700 text-white text-lg font-medium">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-white font-bold text-2xl cursor-pointer hover:text-purple-300 transition-colors mb-2" onClick={handleViewProfile}>
                    {profile.name}
                  </h3>
                  <p className="text-purple-300 text-lg font-medium">{profile.profession}</p>
                </div>

                {/* 3-dot menu */}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-400 hover:text-white p-2 flex-shrink-0"
                    >
                      <MoreVertical size={20} />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-48 p-1 bg-gray-900 border-gray-700">
                    <div className="flex flex-col">
                      <Button
                        variant="ghost"
                        className="justify-start text-left h-auto p-2 text-sm text-white hover:bg-gray-800"
                        onClick={handleViewProfile}
                      >
                        <User size={16} className="mr-2" />
                        View Profile
                      </Button>
                      <Button
                        variant="ghost"
                        className="justify-start text-left h-auto p-2 text-sm text-white hover:bg-gray-800"
                        onClick={handleReportAbuse}
                      >
                        Report Abuse or Block
                      </Button>
                      {isAdmin && (
                        <Button
                          variant="ghost"
                          className="justify-start text-left h-auto p-2 text-sm text-red-400 hover:text-red-300 hover:bg-gray-800"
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

          {/* Mission statement */}
          <p className="text-gray-100 text-lg leading-relaxed font-normal pl-1">{profile.mission}</p>
        </div>

        <div className="flex gap-4 justify-center">
          <Button 
            size="sm" 
            variant="outline" 
            className="flex-1 bg-transparent border-2 border-purple-400 text-white hover:bg-purple-900/20 font-medium py-4 text-base rounded-2xl transition-all duration-200" 
            onClick={handleMessage}
          >
            Message
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            className="flex-1 bg-transparent border-2 border-purple-400 text-white hover:bg-purple-900/20 font-medium py-4 text-base rounded-2xl transition-all duration-200" 
            onClick={handleMeetupRequest}
          >
            Meetup Request
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            className="bg-transparent border-2 border-purple-400 text-white hover:bg-purple-900/20 px-5 py-4 rounded-2xl transition-all duration-200" 
            onClick={() => onToggleFavorite(profile.id, profile.name)}
          >
            <Heart size={22} fill={isFavorite ? '#a855f7' : 'none'} className={isFavorite ? 'text-purple-500' : ''} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default EventProfileCard;
