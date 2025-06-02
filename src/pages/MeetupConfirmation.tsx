
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ArrowLeft, Fireworks } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import FooterNavigation from '@/components/FooterNavigation';
import ProfilePictureModal from '@/components/ProfilePictureModal';
import ParticipantCard from '@/components/meetup/ParticipantCard';
import MeetupDetailsCard from '@/components/meetup/MeetupDetailsCard';
import MeetupActionButtons from '@/components/meetup/MeetupActionButtons';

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
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);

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
    setShowFireworks(true);
    setTimeout(() => {
      setShowFireworks(false);
      setIsConfirmed(true);
      toast({
        title: "Meetup Confirmed",
        description: `You confirmed the meetup with ${notification.name}`,
      });
    }, 2000);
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

  const handleBack = () => {
    navigate('/notifications');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-20 relative">
      {/* Fireworks Animation */}
      {showFireworks && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="relative">
            <Fireworks size={120} className="text-yellow-400 animate-pulse" />
            <div className="absolute inset-0 animate-ping">
              <Fireworks size={120} className="text-yellow-300" />
            </div>
            <div className="absolute inset-0 animate-ping animation-delay-150">
              <Fireworks size={120} className="text-yellow-500" />
            </div>
            <div className="absolute inset-0 animate-ping animation-delay-300">
              <Fireworks size={120} className="text-orange-400" />
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center gap-3 sm:gap-4 mb-6">
          <Button variant="ghost" onClick={handleBack} className="text-gray-400 hover:text-white p-2">
            <ArrowLeft size={24} />
          </Button>
          <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            {isConfirmed ? 'Meetup Confirmed!' : 'Meetup Summary'}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 pb-6 space-y-6">
        {isConfirmed ? (
          /* Profile Pictures Side by Side */
          <Card className="bg-secondary/10 border-border">
            <CardHeader>
              <CardTitle className="text-white text-lg text-center">You're Meeting!</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center gap-8">
                <div className="text-center">
                  <div 
                    className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-3 cursor-pointer border-4 border-purple-400"
                    onClick={() => handleProfileClick(currentUser.image, currentUser.name)}
                  >
                    <img 
                      src={currentUser.image} 
                      alt={currentUser.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-white font-semibold">{currentUser.name}</p>
                </div>
                
                <div className="text-4xl text-purple-400">🤝</div>
                
                <div className="text-center">
                  <div 
                    className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-3 cursor-pointer border-4 border-indigo-400"
                    onClick={() => handleProfileClick(notification.image, notification.name)}
                  >
                    <img 
                      src={notification.image} 
                      alt={notification.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-white font-semibold">{notification.name}</p>
                </div>
              </div>
              
              <div className="text-center mt-6">
                <Button
                  onClick={() => navigate('/notifications')}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  Back to Notifications
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Both Parties Section */}
            <Card className="bg-secondary/10 border-border">
              <CardHeader>
                <CardTitle className="text-white text-lg">Meeting Participants</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Requesting Party */}
                <ParticipantCard
                  title="Requesting Meetup"
                  name={notification.name}
                  profession={notification.profession}
                  mission={notification.mission}
                  image={notification.image}
                  timestamp={notification.timestamp}
                  onProfileClick={handleProfileClick}
                />

                {/* Divider */}
                <div className="border-t border-border"></div>

                {/* Current User */}
                <ParticipantCard
                  title="You"
                  name={currentUser.name}
                  profession={currentUser.profession}
                  mission={currentUser.mission}
                  image={currentUser.image}
                  onProfileClick={handleProfileClick}
                />
              </CardContent>
            </Card>

            {/* Meetup Details */}
            <MeetupDetailsCard meetupDetails={meetupDetails} />

            {/* Action Buttons */}
            <MeetupActionButtons
              onConfirm={handleConfirmMeetup}
              onDecline={handleDeclineMeetup}
              onSendMessage={handleSendMessage}
              onBack={handleBack}
            />
          </>
        )}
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
