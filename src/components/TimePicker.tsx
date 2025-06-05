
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
        // Format for AM/PM display
        const hour12 = hour % 12 || 12;
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayTime = `${hour12}:${minute.toString().padStart(2, '0')} ${ampm}`;
        times.push({ value: timeString, display: displayTime });
      }
    }
    return times;
  };

  const times = generateTimes();

  // Convert the selected value to AM/PM format for display
  const getDisplayValue = (timeValue: string) => {
    if (!timeValue) return '';
    const [hours, minutes] = timeValue.split(':');
    const hour = parseInt(hours);
    const hour12 = hour % 12 || 12;
    const ampm = hour >= 12 ? 'PM' : 'AM';
    return `${hour12}:${minutes} ${ampm}`;
  };

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-full bg-input border-border text-foreground">
        <div className="flex items-center gap-2">
          <Clock size={16} />
          <span>{value ? getDisplayValue(value) : 'Select time'}</span>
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
