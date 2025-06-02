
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
            className="bg-maroon-800 hover:bg-maroon-900 text-white border-0"
            style={{ backgroundColor: '#800000', borderColor: '#800000' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#600000'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#800000'}
          >
            Decline Meetup
          </Button>
          <Button
            onClick={onSendMessage}
            className="bg-purple-800 hover:bg-purple-900 text-white border-0"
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
