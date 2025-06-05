
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Send } from 'lucide-react';
import VoiceControls from './VoiceControls';
import MessageLimits from './MessageLimits';
import MessagePreview from './MessagePreview';

interface CustomMessageFormProps {
  customMessage: string;
  setCustomMessage: (message: string) => void;
  selectedDate?: Date;
  selectedTime: string;
  selectedLocation: string;
  saveCustomMessage: boolean;
  setSaveCustomMessage: (save: boolean) => void;
  onSendMessage: () => void;
  contactName: string;
}

const CustomMessageForm = ({
  customMessage,
  setCustomMessage,
  selectedDate,
  selectedTime,
  selectedLocation,
  saveCustomMessage,
  setSaveCustomMessage,
  onSendMessage,
  contactName
}: CustomMessageFormProps) => {
  return (
    <Card className="bg-card border-border backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground text-lg">Custom Meetup Request</CardTitle>
          <VoiceControls onTranscriptUpdate={setCustomMessage} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Textarea
            placeholder="Write your meetup request here or use voice..."
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            maxLength={200}
            className="min-h-[100px] sm:min-h-[120px] bg-input border-2 border-purple-500 text-foreground placeholder-muted-foreground resize-none"
            rows={4}
          />
        </div>
        
        <MessageLimits messageLength={customMessage.length} maxLength={200} />
        
        {/* Save Custom Message Checkbox */}
        <div className="flex items-center space-x-2">
          <Checkbox
            id="save-message"
            checked={saveCustomMessage}
            onCheckedChange={(checked) => setSaveCustomMessage(checked as boolean)}
            className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
          />
          <label
            htmlFor="save-message"
            className="text-sm font-medium text-foreground cursor-pointer"
          >
            Save this custom message for quick access
          </label>
        </div>
        
        <MessagePreview
          customMessage={customMessage}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          selectedLocation={selectedLocation}
        />
        
        <div className="flex justify-end">
          <Button
            onClick={onSendMessage}
            disabled={!customMessage.trim()}
            className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 w-full sm:w-auto"
          >
            <Send size={16} className="mr-2" />
            Send Request
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CustomMessageForm;
