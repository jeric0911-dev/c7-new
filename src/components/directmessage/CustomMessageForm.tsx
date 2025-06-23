
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import VoiceRecording from './VoiceRecording';
import MessageLimits from '../meetup/MessageLimits';

interface CustomMessageFormProps {
  contactName: string;
  savedMessage: string;
  onSavedMessageUpdate: (message: string) => void;
  customMessage: string;
  onCustomMessageUpdate: (message: string) => void;
}

const CustomMessageForm = ({ 
  contactName, 
  savedMessage, 
  onSavedMessageUpdate,
  customMessage,
  onCustomMessageUpdate
}: CustomMessageFormProps) => {
  const [saveCustomMessage, setSaveCustomMessage] = useState(false);
  const { toast } = useToast();

  const handleCustomMessage = () => {
    if (!customMessage.trim()) return;
    
    // Save the custom message if checkbox is checked and within character limit
    if (saveCustomMessage && customMessage.trim() && customMessage.length <= 200) {
      onSavedMessageUpdate(customMessage);
      console.log('Saved custom message:', customMessage);
      toast({
        title: "Message Saved",
        description: "Your custom message has been saved for quick access.",
      });
    } else if (saveCustomMessage && customMessage.length > 200) {
      toast({
        title: "Message Too Long",
        description: "Custom messages must be 200 characters or less to save.",
        variant: "destructive"
      });
      return;
    }
    
    console.log('Sending custom message:', customMessage, 'to:', contactName);
    onCustomMessageUpdate('');
    setSaveCustomMessage(false);
    // TODO: Implement message sending functionality
  };

  return (
    <Card className="bg-card border-border backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground text-lg">Custom Message</CardTitle>
          <VoiceRecording onTranscriptUpdate={onCustomMessageUpdate} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Textarea
            placeholder="Write your message here or use voice..."
            value={customMessage}
            onChange={(e) => onCustomMessageUpdate(e.target.value)}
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
            disabled={customMessage.length > 200}
          />
          <label
            htmlFor="save-message"
            className={`text-sm font-medium cursor-pointer ${customMessage.length > 200 ? 'text-muted-foreground' : 'text-foreground'}`}
          >
            Save this custom message for quick access {customMessage.length > 200 && '(message too long)'}
          </label>
        </div>
        
        <div className="flex justify-end">
          <Button
            onClick={handleCustomMessage}
            disabled={!customMessage.trim()}
            className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 w-full sm:w-auto"
          >
            <Send size={16} className="mr-2" />
            Send Message
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CustomMessageForm;
