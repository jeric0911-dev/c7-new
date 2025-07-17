
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import VoiceRecording from './VoiceRecording';
import MessageLimits from '../meetup/MessageLimits';

interface CustomMessageFormProps {
  contactName: string;
  savedMessage: string;
  onSavedMessageUpdate: (message: string) => void;
  customMessage: string;
  onCustomMessageUpdate: (message: string) => void;
  contactId?: string; // Add contact ID for message targeting
}

const CustomMessageForm = ({
  contactName,
  savedMessage,
  onSavedMessageUpdate,
  customMessage,
  onCustomMessageUpdate,
  contactId
}: CustomMessageFormProps) => {
  const [saveCustomMessage, setSaveCustomMessage] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const sendMessage = async (messageContent: string) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to send messages.",
        variant: "destructive"
      });
      return false;
    }

    if (!contactId) {
      toast({
        title: "Contact Information Missing",
        description: "Unable to send message - contact information not available.",
        variant: "destructive"
      });
      return false;
    }

    setIsSending(true);

    try {
      // Get current users profile to show their name in the notification
      let senderName = user.email || 'Someone';
      try {
        const { data: profileData } = await supabase
          .from('profiles')
          .select('name')
          .eq('id', user.id)
          .single();

        if (profileData?.name) {
          senderName = profileData.name;
        }
      } catch (error) {
        console.log('Could not fetch sender profile, using email as fallback');
      }

      // Simulate message sending with a delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Store message in localStorage for now (in a real app, this would go to database)
      const messages = JSON.parse(localStorage.getItem('direct_messages') || '[]');
      const newMessage = {
        id: Date.now().toString(),
        sender_id: user.id,
        sender_name: senderName,
        recipient_id: contactId,
        content: messageContent,
        message_type: 'direct_message',
        status: 'sent',
        created_at: new Date().toISOString(),
        contact_name: contactName
      };

      messages.push(newMessage);
      localStorage.setItem('direct_messages', JSON.stringify(messages));

      console.log('Message sent successfully:', newMessage);

      // Create notification in localStorage with sender's name
      const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
      const newNotification = {
        id: Date.now().toString(),
        user_id: contactId,
        type: 'new_message',
        title: `New message from ${senderName}`,
        message: `"${messageContent.substring(0, 50)}${messageContent.length > 50 ? '...' : ''}"`,
        data: {
          sender_id: user.id,
          sender_name: senderName,
          message_id: newMessage.id,
          contact_name: contactName,
          full_message: messageContent
        },
        created_at: new Date().toISOString(),
        read: false
      };

      notifications.push(newNotification);
      localStorage.setItem('notifications', JSON.stringify(notifications));

      toast({
        title: "Message Sent",
        description: `Your message has been sent to ${contactName}.`,
      });

      return true;
    } catch (error: any) {
      console.error('Failed to send message:', error);

      toast({
        title: "Message Failed",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });

      return false;
    } finally {
      setIsSending(false);
    }
  };

  const handleCustomMessage = async () => {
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

    // Send the message
    const success = await sendMessage(customMessage);

    if (success) {
      // Clear the form only if message was sent successfully
      onCustomMessageUpdate('');
      setSaveCustomMessage(false);
    }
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
            disabled={isSending}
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
            disabled={customMessage.length > 200 || isSending}
          />
          <label
            htmlFor="save-message"
            className={`text-sm font-medium cursor-pointer ${customMessage.length > 200 || isSending ? 'text-muted-foreground' : 'text-foreground'}`}
          >
            Save this custom message for quick access {customMessage.length > 200 && '(message too long)'}
          </label>
        </div>

        <div className="flex justify-end">
          <Button
            onClick={handleCustomMessage}
            disabled={!customMessage.trim() || isSending}
            className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 w-full sm:w-auto"
          >
            <Send size={16} className="mr-2" />
            {isSending ? "Sending..." : "Send Message"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CustomMessageForm;
