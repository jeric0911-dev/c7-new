
import { format } from 'date-fns';

interface MessagePreviewProps {
  customMessage: string;
  selectedDate?: Date;
  selectedTime: string;
  selectedLocation: string;
}

const MessagePreview = ({ customMessage, selectedDate, selectedTime, selectedLocation }: MessagePreviewProps) => {
  const generateMeetupMessage = () => {
    let message = customMessage;
    
    if (selectedDate || selectedTime || selectedLocation) {
      message += '\n\nMeetup Details:';
      
      if (selectedDate) {
        message += `\nDate: ${format(selectedDate, 'PPPP')}`;
      }
      
      if (selectedTime) {
        const displayTime = new Date(`2000-01-01T${selectedTime}`).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });
        message += `\nTime: ${displayTime}`;
      }
      
      if (selectedLocation) {
        message += `\nLocation: ${selectedLocation}`;
      }
    }
    
    return message;
  };

  if (!selectedDate && !selectedTime && !selectedLocation) {
    return null;
  }

  return (
    <div className="p-3 bg-secondary/10 rounded-md border border-border">
      <p className="text-xs text-muted-foreground mb-2">Message Preview:</p>
      <p className="text-sm text-foreground whitespace-pre-line">{generateMeetupMessage()}</p>
    </div>
  );
};

export default MessagePreview;
