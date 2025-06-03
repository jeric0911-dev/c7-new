
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface QuickMeetupButtonProps {
  contactName: string;
}

const QuickMeetupButton = ({ contactName }: QuickMeetupButtonProps) => {
  const { toast } = useToast();

  const handleIllComeYourWay = () => {
    console.log('Sending "I\'ll come your way now" request to:', contactName);
    toast({
      title: "Request Sent",
      description: `"I'll come your way now" request sent to ${contactName}. They will receive an Agree/Decline notification.`,
    });
    // TODO: Implement real-time notification system with Supabase
  };

  return (
    <div className="px-4 sm:px-6 mb-6">
      <Button
        onClick={handleIllComeYourWay}
        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 h-auto text-lg border-2 border-purple-500"
      >
        <MapPin size={20} className="mr-2" />
        I'll come your way now
      </Button>
      <p className="text-xs text-muted-foreground mt-2 text-center">
        This will send a real-time notification with location tracking
      </p>
    </div>
  );
};

export default QuickMeetupButton;
