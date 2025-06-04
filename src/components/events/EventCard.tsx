
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Users, Clock, Eye, Edit, Trash2 } from 'lucide-react';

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

interface EventCardProps {
  event: Event;
  showActions?: boolean;
  onView: (eventId: number) => void;
  onEdit: (eventId: number) => void;
  onDelete: (eventId: number) => void;
}

const EventCard = ({ event, showActions = false, onView, onEdit, onDelete }: EventCardProps) => (
  <Card className="mb-4 bg-card/80 border-purple-500/30">
    <CardHeader>
      <div className="flex justify-between items-start">
        <div>
          <CardTitle className="text-foreground text-lg">{event.title}</CardTitle>
          <Badge variant={event.status === 'upcoming' ? 'default' : 'secondary'} className="mt-2 bg-purple-600/20 text-purple-300">
            {event.status === 'upcoming' ? 'Upcoming' : 'Completed'}
          </Badge>
        </div>
        {showActions && (
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onView(event.id)}
              className="text-purple-400 hover:text-purple-300"
            >
              <Eye size={16} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(event.id)}
              className="text-purple-400 hover:text-purple-300"
            >
              <Edit size={16} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(event.id)}
              className="text-purple-400 hover:text-red-400"
            >
              <Trash2 size={16} />
            </Button>
          </div>
        )}
      </div>
    </CardHeader>
    <CardContent>
      <p className="text-foreground/80 mb-4">{event.description}</p>
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Calendar size={16} />
          <span>{event.date}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock size={16} />
          <span>{event.time}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin size={16} />
          <span>{event.location}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Users size={16} />
          <span>{event.attendees}/{event.maxAttendees} attendees</span>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default EventCard;
