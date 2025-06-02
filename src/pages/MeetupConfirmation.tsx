
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, User, MapPin, Calendar, Clock, MessageSquare } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import FooterNavigation from '@/components/FooterNavigation';
import ProfilePictureModal from '@/components/ProfilePictureModal';
import { format } from 'date-fns';

const MeetupConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [profileModalState, setProfileModalState] = useState<{
    isOpen: boolean;
    imageSrc?: string;
    name: string;
  }>({
    isOpen: false,
    name: ''
  });

  const notification = location.state?.notification;
  const meetupDetails = location.state?.meetupDetails;

  // Mock current user data - in a real app this would come from auth context
  const currentUser = {
    name: "You",
    profession: "Software Engineer",
    image: "/placeholder.svg",
    mission: "Passionate about creating innovative solutions that make a difference in people's lives."
  };

  if (!notification) {
    navigate('/notifications');
    return null;
  }

  const handleProfileClick = (imageSrc: string, name: string) => {
    setProfileModalState({
      isOpen: true,
      imageSrc,
      name
    });
  };

  const handleConfirmMeetup = () => {
    toast({
      title: "Meetup Confirmed",
      description: `You confirmed the meetup with ${notification.name}`,
    });
    navigate('/notifications');
  };

  const handleDeclineMeetup = () => {
    toast({
      title: "Meetup Declined",
      description: `You declined the meetup with ${notification.name}`,
      variant: "destructive"
    });
    navigate('/notifications');
  };

  const handleSendMessage = () => {
    navigate('/direct-message');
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

  const formatTime = (timeString: string) => {
    if (!timeString) return null;
    const date = new Date(`2000-01-01T${timeString}`);
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-20">
      {/* Header */}
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center gap-3 sm:gap-4 mb-6">
          <Button variant="ghost" onClick={() => navigate('/notifications')} className="text-gray-400 hover:text-white p-2">
            <ArrowLeft size={24} />
          </Button>
          <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Meetup Summary
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 pb-6 space-y-6">
        {/* Both Parties Section */}
        <Card className="bg-secondary/10 border-border">
          <CardHeader>
            <CardTitle className="text-white text-lg">Meeting Participants</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Requesting Party */}
            <div className="space-y-4">
              <h3 className="font-semibold text-purple-400">Requesting Meetup</h3>
              <div className="flex items-start gap-4">
                <Avatar 
                  className="w-16 h-16 flex-shrink-0 cursor-pointer" 
                  onClick={() => handleProfileClick(notification.image, notification.name)}
                >
                  <AvatarImage src={notification.image} alt={notification.name} />
                  <AvatarFallback className="bg-muted text-muted-foreground">
                    <User size={24} />
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-white mb-1">{notification.name}</h2>
                  <p className="text-lg font-medium text-white mb-2">{notification.profession}</p>
                  <p className="text-sm text-muted-foreground">
                    Requested {formatTimestamp(notification.timestamp)}
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-white">Mission Statement</h4>
                <p className="text-white text-sm leading-relaxed">
                  {notification.mission}
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border"></div>

            {/* Current User */}
            <div className="space-y-4">
              <h3 className="font-semibold text-indigo-400">You</h3>
              <div className="flex items-start gap-4">
                <Avatar 
                  className="w-16 h-16 flex-shrink-0 cursor-pointer" 
                  onClick={() => handleProfileClick(currentUser.image, currentUser.name)}
                >
                  <AvatarImage src={currentUser.image} alt={currentUser.name} />
                  <AvatarFallback className="bg-muted text-muted-foreground">
                    <User size={24} />
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-white mb-1">{currentUser.name}</h2>
                  <p className="text-lg font-medium text-white mb-2">{currentUser.profession}</p>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-white">Mission Statement</h4>
                <p className="text-white text-sm leading-relaxed">
                  {currentUser.mission}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meetup Details */}
        <Card className="bg-secondary/10 border-border">
          <CardHeader>
            <CardTitle className="text-white text-lg">Meetup Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Calendar size={16} className="text-purple-400" />
                <span className="text-white">
                  {meetupDetails?.date 
                    ? format(new Date(meetupDetails.date), 'PPPP')
                    : 'Date to be scheduled'
                  }
                </span>
              </div>
              {meetupDetails?.time && (
                <div className="flex items-center gap-3 text-sm">
                  <Clock size={16} className="text-purple-400" />
                  <span className="text-white">
                    Time: {formatTime(meetupDetails.time)}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-3 text-sm">
                <MapPin size={16} className="text-purple-400" />
                <span className="text-white">
                  {meetupDetails?.location || 'Location to be determined'}
                </span>
              </div>
            </div>

            {/* Custom Message */}
            {meetupDetails?.customMessage && (
              <div className="space-y-2 pt-4 border-t border-border">
                <h3 className="font-semibold text-white">Message</h3>
                <div className="p-3 bg-secondary/20 rounded-md border border-border">
                  <p className="text-white text-sm leading-relaxed whitespace-pre-line">
                    {meetupDetails.customMessage}
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <Card className="bg-secondary/10 border-border">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-3">
              <Button
                onClick={handleConfirmMeetup}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                Confirm Meetup
              </Button>
              <Button
                onClick={handleDeclineMeetup}
                variant="destructive"
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Decline Meetup
              </Button>
              <Button
                onClick={handleSendMessage}
                variant="outline"
                className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white"
              >
                <MessageSquare size={16} className="mr-2" />
                Send Message First
              </Button>
              <Button
                onClick={() => navigate('/notifications')}
                variant="ghost"
                className="text-gray-400 hover:text-white"
              >
                Back to Notifications
              </Button>
            </div>
          </CardContent>
        </Card>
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

export default MeetupConfirmation;
