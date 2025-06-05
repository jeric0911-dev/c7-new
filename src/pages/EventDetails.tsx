
import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import FooterNavigation from '@/components/FooterNavigation';
import EventPostCreator from '@/components/event/EventPostCreator';
import ContactCard from '@/components/contacts/ContactCard';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Clock, 
  ArrowLeft, 
  User, 
  MessageCircle,
  UserPlus,
  CalendarPlus,
  Heart,
  Link as LinkIcon
} from 'lucide-react';

const EventDetails = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const eventId = searchParams.get('id');
  const { toast } = useToast();
  
  const [eventData, setEventData] = useState<any>(null);
  const [favoriteProfiles, setFavoriteProfiles] = useState<Set<string>>(new Set());

  // Mock event data - in real app this would come from backend
  useEffect(() => {
    if (eventId) {
      // Mock data based on the event ID
      const mockEventData = {
        id: eventId,
        title: "Tech Meetup Downtown",
        date: "2024-06-15",
        time: "18:00",
        location: "Downtown Conference Center",
        attendees: 25,
        maxAttendees: 50,
        status: "completed",
        description: "Join us for an evening of networking and tech talks.",
        adminName: "Sarah Johnson",
        adminImage: "",
        attendeeProfiles: [
          {
            id: 'jane-smith',
            name: 'Jane Smith',
            profession: 'Software Engineer',
            mission: 'Building innovative tech solutions to connect people and transform communities through code.',
            image: 'https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=100&h=100&fit=crop',
            eventTitle: 'Tech Meetup Downtown',
            link: 'https://linkedin.com/in/janesmith'
          },
          {
            id: 'michael-johnson',
            name: 'Michael Johnson',
            profession: 'Creative Director',
            mission: 'Passionate about visual storytelling and creating meaningful brand experiences that inspire.',
            image: 'https://images.unsplash.com/photo-1485833077593-4278bba3f11f?w=100&h=100&fit=crop',
            eventTitle: 'Tech Meetup Downtown'
          },
          {
            id: 'sarah-davis',
            name: 'Sarah Davis',
            profession: 'Data Scientist',
            mission: 'Using data insights to solve complex problems and drive positive change in healthcare and beyond.',
            image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=100&h=100&fit=crop',
            eventTitle: 'Tech Meetup Downtown'
          }
        ]
      };
      setEventData(mockEventData);
    }
  }, [eventId]);

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const handleAddToContacts = (contact: any) => {
    const newFavorites = new Set(favoriteProfiles);
    if (favoriteProfiles.has(contact.id)) {
      newFavorites.delete(contact.id);
      setFavoriteProfiles(newFavorites);
      toast({
        title: "Contact Removed",
        description: `${contact.name} has been removed from your contacts.`
      });
    } else {
      newFavorites.add(contact.id);
      setFavoriteProfiles(newFavorites);
      toast({
        title: "Contact Added",
        description: `${contact.name} has been added to your contacts.`
      });
    }
  };

  const handleDirectMessage = (contact: any) => {
    toast({
      title: "Direct Message",
      description: `Opening chat with ${contact.name}...`
    });
  };

  const handleMeetupRequest = (contact: any) => {
    toast({
      title: "Meetup Request",
      description: `Meetup request sent to ${contact.name}!`
    });
  };

  const handleViewProfile = (contact: any) => {
    toast({
      title: "Profile View",
      description: `Viewing ${contact.name}'s profile...`
    });
  };

  if (!eventData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Loading Event Details...</h2>
          <p className="text-gray-400">Please wait while we fetch the event information.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-24">
      {/* Header */}
      <div className="p-4 sm:p-6 border-b border-purple-500/20">
        <div className="flex items-center gap-4 mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="text-gray-400 hover:text-white"
          >
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-xl sm:text-2xl font-bold text-white">Event Details</h1>
        </div>

        {/* Event Info Card */}
        <Card className="bg-black/60 border-white/20">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-white text-lg">{eventData.title}</CardTitle>
                <Badge 
                  variant={eventData.status === 'upcoming' ? 'default' : 'secondary'} 
                  className={`mt-2 ${
                    eventData.status === 'completed' 
                      ? 'bg-gray-700 text-gray-300 border-gray-600' 
                      : ''
                  }`}
                >
                  {eventData.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-4">{eventData.description}</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-gray-400">
                <Calendar size={16} />
                <span>{eventData.date}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Clock size={16} />
                <span>{formatTime(eventData.time)}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin size={16} />
                <span>{eventData.location}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Users size={16} />
                <span>{eventData.attendees}/{eventData.maxAttendees} attendees</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for different sections */}
      <div className="p-4 sm:p-6">
        <Tabs defaultValue="attendees" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-black/60 border border-white/20">
            <TabsTrigger value="attendees" className="text-white data-[state=active]:bg-purple-600">
              Attendees
            </TabsTrigger>
            <TabsTrigger value="news" className="text-white data-[state=active]:bg-purple-600">
              Event News
            </TabsTrigger>
            <TabsTrigger value="materials" className="text-white data-[state=active]:bg-purple-600">
              Materials
            </TabsTrigger>
          </TabsList>

          <TabsContent value="attendees" className="mt-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">Event Attendees</h3>
              {eventData.attendeeProfiles.map((attendee: any) => (
                <ContactCard
                  key={attendee.id}
                  contact={attendee}
                  showMissions={true}
                  onViewProfile={handleViewProfile}
                  onDirectMessage={handleDirectMessage}
                  onMeetupRequest={handleMeetupRequest}
                  onRemoveFromContacts={handleAddToContacts}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="news" className="mt-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">Event News & Updates</h3>
              <EventPostCreator />
            </div>
          </TabsContent>

          <TabsContent value="materials" className="mt-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">Event Materials</h3>
              <Card className="bg-black/60 border-white/20">
                <CardContent className="p-6">
                  <div className="text-center text-gray-400">
                    <p className="mb-4">Event materials and presentations will appear here.</p>
                    <p className="text-sm">Materials include slides, documents, photos, and videos shared during the event.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <FooterNavigation />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default EventDetails;
