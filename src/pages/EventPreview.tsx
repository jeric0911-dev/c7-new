
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, QrCode, Link2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import EventHeader from '@/components/event/EventHeader';
import FooterNavigation from '@/components/FooterNavigation';

const EventPreview = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const event = location.state?.event;

  if (!event) {
    navigate('/browse-events');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 border-b border-purple-500/30">
        <div className="flex items-center gap-4 p-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/browse-events')}
            className="text-purple-400 hover:text-purple-300"
          >
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-lg font-semibold text-foreground">Event Preview</h1>
        </div>
      </div>

      {/* Event Header */}
      <EventHeader
        title={event.title}
        location={event.location}
        headerImage="/lovable-uploads/85a194e8-78e1-4225-a7c4-53a08ba977c7.png"
      />

      {/* Access Restriction Notice */}
      <div className="p-6">
        <div className="bg-amber-950/20 border border-amber-700/30 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-3">
            <Lock className="text-amber-400 flex-shrink-0" size={20} />
            <div>
              <h3 className="font-semibold text-amber-200 mb-1">Private Event Preview</h3>
              <p className="text-amber-200/80 text-sm">
                You're viewing a limited preview. To join this event and interact with members, 
                you need an invitation link or QR code from the event creator.
              </p>
            </div>
          </div>
        </div>

        {/* Event Description */}
        <Card className="bg-card/80 border-purple-500/30 mb-6">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground mb-3">About This Event</h3>
            <p className="text-foreground/80">{event.description}</p>
            
            <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
              <div>
                <span className="text-muted-foreground">Date:</span>
                <span className="text-foreground ml-2">
                  {new Date(event.date).toLocaleDateString()}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Attendees:</span>
                <span className="text-foreground ml-2">
                  {event.attendees}/{event.maxAttendees}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preview Profiles (Non-interactive) */}
        <Card className="bg-card/80 border-purple-500/30 mb-6">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Event Members Preview</h3>
            <div className="space-y-4">
              {event.previewProfiles.map((profile: any) => (
                <div 
                  key={profile.id} 
                  className="flex items-center gap-4 p-3 bg-secondary/10 rounded-lg opacity-75"
                >
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={profile.image} />
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      {profile.name.split(' ').map((n: string) => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{profile.name}</h4>
                    <p className="text-sm text-purple-400">{profile.profession}</p>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Lock size={16} />
                    <span className="text-xs">Locked</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 p-3 bg-purple-900/20 border border-purple-500/30 rounded-lg">
              <p className="text-sm text-purple-200 text-center">
                Join the event to see all members and interact with them
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Join Options */}
        <Card className="bg-card/80 border-purple-500/30">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground mb-4">How to Join This Event</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-secondary/10 rounded-lg">
                <QrCode className="text-purple-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-foreground">Scan QR Code</p>
                  <p className="text-xs text-muted-foreground">
                    Ask the event creator for the QR code
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-secondary/10 rounded-lg">
                <Link2 className="text-purple-400" size={20} />
                <div>
                  <p className="text-sm font-medium text-foreground">Use Invitation Link</p>
                  <p className="text-xs text-muted-foreground">
                    Get an invitation link from the event creator
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <Button 
                onClick={() => navigate('/qr-scanner')}
                className="flex-1 bg-purple-600 hover:bg-purple-700"
              >
                <QrCode size={16} className="mr-2" />
                Scan QR Code
              </Button>
              <Button 
                variant="outline"
                onClick={() => navigate('/browse-events')}
                className="flex-1 border-purple-400 text-purple-400 hover:bg-purple-600/20"
              >
                Back to Browse
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <FooterNavigation />
    </div>
  );
};

export default EventPreview;
