
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, User, MapPin, Calendar, Clock, Users, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

const EventPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isFavorited, setIsFavorited] = useState(false);

  const handleToggleFavorite = () => {
    if (isFavorited) {
      setIsFavorited(false);
      toast({
        title: "Contact Removed",
        description: "This event host has been removed from your contacts.",
      });
    } else {
      setIsFavorited(true);
      toast({
        title: "Contact Added",
        description: "This event host has been added to your contacts.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" onClick={() => navigate('/')} className="text-gray-400 hover:text-white p-2">
            <ArrowLeft size={24} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleToggleFavorite}
            className={`p-2 transition-colors ${
              isFavorited
                ? 'text-purple-400 hover:text-purple-300 hover:bg-purple-800/30'
                : 'text-gray-400 hover:text-purple-400 hover:bg-gray-800/30'
            }`}
            title={isFavorited ? "Remove from contacts" : "Add to contacts"}
          >
            <Heart 
              size={20} 
              fill={isFavorited ? 'currentColor' : 'none'}
            />
          </Button>
        </div>
      </div>

      {/* Event Banner */}
      <div className="px-6 mb-6">
        <div className="relative h-48 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute bottom-4 left-4">
            <h1 className="text-2xl font-bold text-white mb-2">Creative Workshop 2024</h1>
            <div className="flex items-center gap-2 text-white/90">
              <Calendar size={16} />
              <span>March 15, 2024</span>
            </div>
          </div>
        </div>
      </div>

      {/* Event Details */}
      <div className="px-6 space-y-6">
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground">Event Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Calendar className="text-purple-400" size={20} />
              <div>
                <p className="text-foreground font-medium">Date</p>
                <p className="text-muted-foreground">Friday, March 15, 2024</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Clock className="text-purple-400" size={20} />
              <div>
                <p className="text-foreground font-medium">Time</p>
                <p className="text-muted-foreground">2:00 PM - 6:00 PM</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="text-purple-400" size={20} />
              <div>
                <p className="text-foreground font-medium">Location</p>
                <p className="text-muted-foreground">Innovation Hub, Downtown</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Users className="text-purple-400" size={20} />
              <div>
                <p className="text-foreground font-medium">Attendees</p>
                <p className="text-muted-foreground">42 people attending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Host Information */}
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground">Event Host</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face" alt="Sarah Chen" />
                <AvatarFallback className="bg-muted text-muted-foreground">
                  <User size={24} />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-foreground font-semibold">Sarah Chen</h3>
                <p className="text-muted-foreground">Event Organizer</p>
                <p className="text-muted-foreground text-sm mt-1">
                  Passionate about bringing creative minds together
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground">About This Event</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              Join us for an inspiring creative workshop where artists, designers, and innovators come together to share ideas, collaborate on projects, and push the boundaries of creativity. This event features hands-on activities, networking opportunities, and presentations from industry leaders.
            </p>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3 pb-6">
          <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
            RSVP to Event
          </Button>
          <Button variant="outline" className="w-full border-border text-foreground hover:bg-accent">
            Share Event
          </Button>
        </div>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default EventPage;
