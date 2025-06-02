
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import TimePicker from '@/components/TimePicker';
import LocationPicker from '@/components/LocationPicker';

interface MeetupDetailsFormProps {
  selectedDate?: Date;
  selectedTime: string;
  selectedLocation: string;
  onDateChange: (date: Date | undefined) => void;
  onTimeChange: (time: string) => void;
  onLocationChange: (location: string) => void;
}

const MeetupDetailsForm = ({
  selectedDate,
  selectedTime,
  selectedLocation,
  onDateChange,
  onTimeChange,
  onLocationChange
}: MeetupDetailsFormProps) => {
  return (
    <Card className="bg-card border-border backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-card-foreground text-lg">Meetup Details</CardTitle>
        <div className="pt-2">
          <p className="text-xs text-muted-foreground leading-relaxed">
            This section is optional. If you select a Date, Time, or Location, it will be noted on your Meetup Calendar and sent with your message and added to your selected person's Meetup Calendar, once accepted.
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Date Picker */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Date</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal bg-input border-border",
                  !selectedDate && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={onDateChange}
                disabled={(date) => date < new Date()}
                initialFocus
                className={cn("p-3 pointer-events-auto")}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Time Picker */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Time</label>
          <TimePicker value={selectedTime} onChange={onTimeChange} />
        </div>

        {/* Location Picker */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Location</label>
          <LocationPicker value={selectedLocation} onChange={onLocationChange} />
        </div>
      </CardContent>
    </Card>
  );
};

export default MeetupDetailsForm;
