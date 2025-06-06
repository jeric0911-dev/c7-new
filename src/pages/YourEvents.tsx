
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';
import EventsTab from '@/components/events/EventsTab';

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

  const handleCreateEvent = () => {
    navigate('/event/create');
  };

  const handleDiscoverEvents = () => {
    navigate('/event');
  };

  const handlePreNetworking = (eventId: number) => {
    // Navigate to event page for pre-networking
    navigate(`/event?id=${eventId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-24">
      {/* Header */}
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            Your Events
          </h1>
          <Button
            onClick={handleCreateEvent}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            Create Event
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 sm:px-6 pb-6">
        <EventsTab
          createdEvents={createdEvents}
          attendedEvents={attendedEvents}
          onView={handleViewEvent}
          onEdit={handleEditEvent}
          onDelete={handleDeleteEvent}
          onCreateEvent={handleCreateEvent}
          onDiscoverEvents={handleDiscoverEvents}
          onPreNetworking={handlePreNetworking}
        />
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
