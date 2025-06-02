
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { format } from 'date-fns';

interface MeetupDetailsCardProps {
  meetupDetails?: {
    date?: string;
    time?: string;
    location?: string;
    customMessage?: string;
  };
}

const MeetupDetailsCard = ({ meetupDetails }: MeetupDetailsCardProps) => {
  const formatTime = (timeString: string) => {
    if (!timeString) return null;
    const date = new Date(`2000-01-01T${timeString}`);
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  return (
    <Card className="bg-purple-950/50 border-purple-800/30 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white text-lg">Meetup Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <Calendar size={16} className="text-purple-400" />
            <span className="text-white">
              {meetupDetails?.date 
                ? format(new Date(meetupDetails.date), 'PPPP')
                : 'Date to be scheduled'
              }
            </span>
          </div>
          {meetupDetails?.time && (
            <div className="flex items-center gap-3 text-sm">
              <Clock size={16} className="text-purple-400" />
              <span className="text-white">
                Time: {formatTime(meetupDetails.time)}
              </span>
            </div>
          )}
          <div className="flex items-center gap-3 text-sm">
            <MapPin size={16} className="text-purple-400" />
            <span className="text-white">
              {meetupDetails?.location || 'Location to be determined'}
            </span>
          </div>
        </div>

        {meetupDetails?.customMessage && (
          <div className="space-y-2 pt-4 border-t border-purple-700/30">
            <h3 className="font-semibold text-white">Message</h3>
            <div className="p-3 bg-purple-900/30 rounded-md border border-purple-700/30">
              <p className="text-white text-sm leading-relaxed whitespace-pre-line">
                {meetupDetails.customMessage}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MeetupDetailsCard;
