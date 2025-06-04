import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users, Clock, Eye, Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';

const YourEvents = () => {
  const navigate = useNavigate();

  // Mock data - in a real app, this would come from your backend/state management
  const [createdEvents] = useState([
    {
      id: 1,
      title: "Tech Meetup Downtown",
      date: "2024-06-15",
      time: "18:00",
      location: "Downtown Conference Center",
      attendees: 25,
      maxAttendees: 50,
      status: "upcoming",
      description: "Join us for an evening of networking and tech talks."
    },
    {
      id: 2,
      title: "Weekend Hiking Trip",
      date: "2024-06-20",
      time: "08:00",
      location: "Blue Ridge Mountains",
      attendees: 12,
      maxAttendees: 20,
      status: "upcoming",
      description: "Explore nature with fellow outdoor enthusiasts."
    },
    {
      id: 5,
      title: "Book Club Meeting",
      date: "2024-06-25",
      time: "19:00",
      location: "Central Library",
      attendees: 8,
      maxAttendees: 15,
      status: "upcoming",
      description: "Monthly discussion of our latest book selection."
    }
  ]);

  const [attendedEvents] = useState([
    {
      id: 3,
      title: "Coffee & Code",
      date: "2024-05-28",
      time: "10:00",
      location: "Local Coffee Shop",
      attendees: 15,
      maxAttendees: 20,
      status: "completed",
      description: "Casual coding session over coffee."
    },
    {
      id: 4,
      title: "Photography Workshop",
      date: "2024-05-25",
      time: "14:00",
      location: "City Park",
      attendees: 30,
      maxAttendees: 30,
      status: "completed",
      description: "Learn basic photography techniques."
    },
    {
      id: 6,
      title: "Art Gallery Opening",
      date: "2024-05-20",
      time: "17:30",
      location: "Modern Art Museum",
      attendees: 45,
      maxAttendees: 50,
      status: "completed",
      description: "Exhibition opening featuring local artists."
    }
  ]);

  const handleViewEvent = (eventId: number) => {
    navigate(`/event?id=${eventId}`);
  };

  const handleEditEvent = (eventId: number) => {
    navigate(`/event/create?edit=${eventId}`);
  };

  const handleDeleteEvent = (eventId: number) => {
    // In a real app, this would delete the event
    console.log('Delete event:', eventId);
  };

  const EventCard = ({ event, showActions = false }: { event: any; showActions?: boolean }) => (
    <Card className="mb-4 bg-black/60 border-white/20">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-white text-lg">{event.title}</CardTitle>
            <Badge variant={event.status === 'upcoming' ? 'default' : 'secondary'} className="mt-2">
              {event.status === 'upcoming' ? 'Upcoming' : 'Completed'}
            </Badge>
          </div>
          {showActions && (
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleViewEvent(event.id)}
                className="text-gray-400 hover:text-white"
              >
                <Eye size={16} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleEditEvent(event.id)}
                className="text-gray-400 hover:text-white"
              >
                <Edit size={16} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDeleteEvent(event.id)}
                className="text-gray-400 hover:text-red-400"
              >
                <Trash2 size={16} />
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-gray-300 mb-4">{event.description}</p>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gray-400">
            <Calendar size={16} />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Clock size={16} />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <MapPin size={16} />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Users size={16} />
            <span>{event.attendees}/{event.maxAttendees} attendees</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-24">
      {/* Header */}
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            Your Events
          </h1>
          <Button
            onClick={() => navigate('/event/create')}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            Create Event
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 sm:px-6 pb-6">
        <Tabs defaultValue="created" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-black/60 border border-white/20">
            <TabsTrigger value="created" className="text-white data-[state=active]:bg-purple-600">
              Created Events ({createdEvents.length})
            </TabsTrigger>
            <TabsTrigger value="attended" className="text-white data-[state=active]:bg-purple-600">
              Attended Events ({attendedEvents.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="created" className="mt-6">
            {createdEvents.length > 0 ? (
              <div>
                {createdEvents.map((event) => (
                  <EventCard key={event.id} event={event} showActions={true} />
                ))}
              </div>
            ) : (
              <Card className="bg-black/60 border-white/20 text-center py-12">
                <CardContent>
                  <p className="text-gray-400 mb-4">You haven't created any events yet.</p>
                  <Button
                    onClick={() => navigate('/event/create')}
                    className="bg-purple-600 hover:bg-purple-700 text-white"
                  >
                    Create Your First Event
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="attended" className="mt-6">
            {attendedEvents.length > 0 ? (
              <div>
                {attendedEvents.map((event) => (
                  <EventCard key={event.id} event={event} showActions={false} />
                ))}
              </div>
            ) : (
              <Card className="bg-black/60 border-white/20 text-center py-12">
                <CardContent>
                  <p className="text-gray-400 mb-4">You haven't attended any events yet.</p>
                  <Button
                    onClick={() => navigate('/event')}
                    className="bg-purple-600 hover:bg-purple-700 text-white"
                  >
                    Discover Events
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer Navigation */}
      <FooterNavigation />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default YourEvents;
