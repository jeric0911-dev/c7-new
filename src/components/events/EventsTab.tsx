
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import EventCard from './EventCard';
import EmptyState from './EmptyState';

interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  maxAttendees: number;
  status: string;
  description: string;
}

interface EventsTabProps {
  createdEvents: Event[];
  attendedEvents: Event[];
  onView: (eventId: number) => void;
  onEdit: (eventId: number) => void;
  onDelete: (eventId: number) => void;
  onCreateEvent: () => void;
  onDiscoverEvents: () => void;
  onPreNetworking: (eventId: number) => void;
}

const EventsTab = ({ 
  createdEvents, 
  attendedEvents, 
  onView, 
  onEdit, 
  onDelete, 
  onCreateEvent, 
  onDiscoverEvents,
  onPreNetworking 
}: EventsTabProps) => (
  <Tabs defaultValue="created" className="w-full">
    <TabsList className="grid w-full grid-cols-2 bg-black/60 border border-white/20">
      <TabsTrigger value="created" className="text-white data-[state=active]:bg-purple-600 data-[state=active]:text-white">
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
            <EventCard 
              key={event.id} 
              event={event} 
              showActions={true} 
              showAttendees={false}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
              onPreNetworking={onPreNetworking}
            />
          ))}
        </div>
      ) : (
        <EmptyState type="created" onAction={onCreateEvent} />
      )}
    </TabsContent>

    <TabsContent value="attended" className="mt-6">
      {attendedEvents.length > 0 ? (
        <div>
          {attendedEvents.map((event) => (
            <EventCard 
              key={event.id} 
              event={event} 
              showActions={false}
              showAttendees={true}
              showAdminProfile={true}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <EmptyState type="attended" onAction={onDiscoverEvents} />
      )}
    </TabsContent>
  </Tabs>
);

export default EventsTab;
