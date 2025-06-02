
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { MapPin, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface EventBasicInfoProps {
  formData: {
    eventName: string;
    location: string;
  };
  eventStartDate: Date | undefined;
  onInputChange: (field: string, value: string) => void;
  onDateChange: (date: Date | undefined) => void;
}

const EventBasicInfo = ({ formData, eventStartDate, onInputChange, onDateChange }: EventBasicInfoProps) => {
  return (
    <>
      {/* Event Name Field */}
      <div className="space-y-2">
        <Label htmlFor="eventName" className="text-foreground">
          Event Name
        </Label>
        <Input
          id="eventName"
          type="text"
          value={formData.eventName}
          onChange={e => onInputChange('eventName', e.target.value)}
          placeholder="Enter event name"
          className="bg-input border-border text-foreground placeholder-muted-foreground"
        />
      </div>

      {/* Location Field */}
      <div className="space-y-2">
        <Label htmlFor="location" className="text-foreground flex items-center gap-2">
          <MapPin size={16} />
          Location
        </Label>
        <Input
          id="location"
          type="text"
          value={formData.location}
          onChange={e => onInputChange('location', e.target.value)}
          placeholder="Enter event location"
          className="bg-input border-border text-foreground placeholder-muted-foreground"
        />
      </div>

      {/* Event Start Date Field */}
      <div className="space-y-2">
        <Label className="text-foreground flex items-center gap-2">
          <CalendarIcon size={16} />
          Event Start Date
        </Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-normal bg-input border-border text-foreground",
                !eventStartDate && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {eventStartDate ? format(eventStartDate, "PPP") : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={eventStartDate}
              onSelect={onDateChange}
              disabled={(date) => date < new Date()}
              initialFocus
              className="p-3 pointer-events-auto"
            />
          </PopoverContent>
        </Popover>
      </div>
    </>
  );
};

export default EventBasicInfo;
