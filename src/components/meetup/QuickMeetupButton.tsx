
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface QuickMeetupButtonProps {
  contactName: string;
  onQuickMeetup: () => void;
}

const QuickMeetupButton = ({ contactName, onQuickMeetup }: QuickMeetupButtonProps) => {
  const { toast } = useToast();

  const handleQuickMeetup = () => {
    onQuickMeetup();
    toast({
      title: "Quick Meetup",
      description: `Quick meetup request prepared for ${contactName}`,
    });
  };

  return (
    <div className="px-4 sm:px-6 pb-4">
      <Button
        onClick={handleQuickMeetup}
        className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
      >
        <MapPin size={20} />
        Quick Meetup with {contactName}
      </Button>
    </div>
  );
};

export default QuickMeetupButton;
