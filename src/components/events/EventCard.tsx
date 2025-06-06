
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Calendar, MapPin, Users, Clock, Eye, Edit, Trash2, MessageCircle, User, Network } from 'lucide-react';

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
  showAttendees?: boolean;
  showAdminProfile?: boolean;
  onView: (eventId: number) => void;
  onEdit: (eventId: number) => void;
  onDelete: (eventId: number) => void;
  onPreNetworking?: (eventId: number) => void;
}

const EventCard = ({ 
  event, 
  showActions = false, 
  showAttendees = true, 
  showAdminProfile = false, 
  onView, 
  onEdit, 
  onDelete,
  onPreNetworking
}: EventCardProps) => {
  const handleDirectMessage = () => {
    console.log('Direct message to admin for event:', event.id);
  };

  // Convert 24-hour time to 12-hour AM/PM format
  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <Card className="mb-4 bg-black/60 border-white/20">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-white text-lg">{event.title}</CardTitle>
            <Badge 
              variant={event.status === 'upcoming' ? 'default' : 'secondary'} 
              className={`mt-2 ${
                event.status === 'completed' 
                  ? 'bg-gray-700 text-gray-300 border-gray-600' 
                  : ''
              }`}
            >
              {event.status === 'upcoming' ? 'Upcoming' : 'Completed'}
            </Badge>
          </div>
          <div className="flex gap-2">
            {showAdminProfile && event.status === 'completed' && (
              <>
                <div className="flex items-center gap-2 mr-4">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      <User size={12} />
                    </AvatarFallback>
                  </Avatar>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleDirectMessage}
                    className="text-gray-400 hover:text-white"
                  >
                    <MessageCircle size={16} />
                  </Button>
                </div>
              </>
            )}
            {showActions && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onView(event.id)}
                  className="text-gray-400 hover:text-white"
                >
                  <Eye size={16} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEdit(event.id)}
                  className="text-gray-400 hover:text-white"
                >
                  <Edit size={16} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(event.id)}
                  className="text-gray-400 hover:text-red-400"
                >
                  <Trash2 size={16} />
                </Button>
              </>
            )}
          </div>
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
            <span>{formatTime(event.time)}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <MapPin size={16} />
            <span>{event.location}</span>
          </div>
          {showAttendees && (
            <div className="flex items-center gap-2 text-gray-400">
              <Users size={16} />
              <span>{event.attendees}/{event.maxAttendees} attendees</span>
            </div>
          )}
        </div>
        
        {/* Pre-Networking Button for Created Events */}
        {showActions && onPreNetworking && event.status === 'upcoming' && (
          <div className="mt-4">
            <Button
              onClick={() => onPreNetworking(event.id)}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white flex items-center gap-2"
            >
              <Network size={16} />
              Event Pre-Marketing
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default EventCard;
