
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
      <CardContent className="pt-6 bg-slate-900">
        <div className="flex flex-col gap-3">
          <Button 
            onClick={onConfirm} 
            className="text-white bg-sky-950 hover:bg-sky-800 border-2 border-purple-500"
          >
            Confirm Meetup
          </Button>
          <Button 
            onClick={onDecline} 
            style={{
              backgroundColor: '#800000',
              borderColor: '#800000'
            }} 
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#600000'} 
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#800000'} 
            className="bg-maroon-800 hover:bg-maroon-900 border-2 border-purple-500 text-purple-50 bg-zinc-700 hover:bg-zinc-600"
          >
            Decline Meetup
          </Button>
          <Button 
            onClick={onSendMessage} 
            className="bg-purple-800 hover:bg-purple-900 text-white border-2 border-purple-500"
          >
            <MessageSquare size={16} className="mr-2" />
            Send Message First
          </Button>
          <Button 
            onClick={onBack} 
            variant="ghost" 
            className="text-zinc-50 bg-slate-800 hover:bg-slate-700 border-2 border-purple-500"
          >
            Back to Notifications
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MeetupActionButtons;
