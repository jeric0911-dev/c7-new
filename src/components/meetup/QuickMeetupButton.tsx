
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface QuickMeetupButtonProps {
  contactName: string;
}

const QuickMeetupButton = ({ contactName }: QuickMeetupButtonProps) => {
  const { toast } = useToast();

  return null;
};

export default QuickMeetupButton;
