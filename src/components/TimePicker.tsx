
import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Clock } from 'lucide-react';

interface TimePickerProps {
  value: string;
  onChange: (time: string) => void;
}

const TimePicker: React.FC<TimePickerProps> = ({ value, onChange }) => {
  const generateTimes = () => {
    const times = [];
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 10) {
        const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const displayTime = new Date(`2000-01-01T${timeString}`).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });
        times.push({ value: timeString, display: displayTime });
      }
    }
    return times;
  };

  const times = generateTimes();

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-full bg-input border-border text-foreground">
        <div className="flex items-center gap-2">
          <Clock size={16} />
          <SelectValue placeholder="Select time" />
        </div>
      </SelectTrigger>
      <SelectContent className="max-h-60 bg-popover border-border">
        {times.map((time) => (
          <SelectItem key={time.value} value={time.value} className="text-popover-foreground hover:bg-accent">
            {time.display}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default TimePicker;
