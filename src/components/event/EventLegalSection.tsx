
import { Button } from '@/components/ui/button';

const EventLegalSection = () => {
  return (
    <div className="space-y-3 pt-4 border-t border-border">
      <div className="text-center space-y-2">
        <Button variant="link" className="text-muted-foreground hover:text-foreground underline p-0 h-auto">
          User Agreement
        </Button>
        <span className="text-muted-foreground mx-2">•</span>
        <Button variant="link" className="text-muted-foreground hover:text-foreground underline p-0 h-auto">
          Privacy Policy
        </Button>
      </div>
      <p className="text-xs text-muted-foreground text-center">
        By creating an event, you agree to our terms of service and privacy policy.
      </p>
    </div>
  );
};

export default EventLegalSection;
