
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MessageSquare } from 'lucide-react';

interface MeetupActionButtonsProps {
  onConfirm: () => void;
  onDecline: () => void;
  onSendMessage: () => void;
  onBack: () => void;
}

const MeetupActionButtons = ({ 
  onConfirm, 
  onDecline, 
  onSendMessage, 
  onBack 
}: MeetupActionButtonsProps) => {
  return (
    <Card className="bg-secondary/10 border-border">
      <CardContent className="pt-6">
        <div className="flex flex-col gap-3">
          <Button
            onClick={onConfirm}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            Confirm Meetup
          </Button>
          <Button
            onClick={onDecline}
            variant="destructive"
            className="bg-red-600 hover:bg-red-700 text-white"
          >
            Decline Meetup
          </Button>
          <Button
            onClick={onSendMessage}
            variant="outline"
            className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white"
          >
            <MessageSquare size={16} className="mr-2" />
            Send Message First
          </Button>
          <Button
            onClick={onBack}
            variant="ghost"
            className="text-gray-400 hover:text-white"
          >
            Back to Notifications
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MeetupActionButtons;
