
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User } from 'lucide-react';

interface EventInfoProps {
  eventData: any;
  eventId: string | null;
}

const EventInfo = ({ eventData, eventId }: EventInfoProps) => {
  return (
    <div className="text-center space-y-2">
      <h2 className="text-2xl font-bold text-foreground">
        {eventData?.name || 'Your Event'}
      </h2>
      <p className="text-muted-foreground">
        {eventData?.location || 'Location TBD'}
      </p>
      {eventId && (
        <p className="text-xs text-muted-foreground">Event ID: {eventId}</p>
      )}
      <div className="flex items-center justify-center gap-3 mt-4">
        <Avatar className="w-10 h-10">
          <AvatarImage src="" />
          <AvatarFallback className="bg-muted text-muted-foreground">
            <User size={20} />
          </AvatarFallback>
        </Avatar>
        <span className="text-foreground font-medium">Event Creator</span>
      </div>
    </div>
  );
};

export default EventInfo;
