
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import EventAdminProfile from '@/components/event/EventAdminProfile';
import EventPostCreator from '@/components/event/EventPostCreator';
import EventInstructions from '@/components/event/EventInstructions';
import EventLegalSection from '@/components/event/EventLegalSection';

const EventSettings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Event settings saved');
    
    toast({
      title: "Event Created",
      description: "Your event has been created successfully!",
    });
    
    // Navigate to QR code page
    navigate('/event/qr-code');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => navigate('/event/create')} className="text-gray-400 hover:text-white p-2">
            <ArrowLeft size={24} />
          </Button>
          <div className="relative">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Live Event News Feed
            </h1>
            <p className="text-gray-400 text-sm">
              Configure your event settings and details
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6">
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardContent className="pt-6">
            <form onSubmit={handleCreateEvent} className="space-y-6">
              {/* Admin Profile Display */}
              <EventAdminProfile />

              {/* Facebook-style Post Creator - Moved to top */}
              <EventPostCreator />

              {/* Instructions Text */}
              <EventInstructions />

              {/* Create Event Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg shadow-lg transition-all duration-300"
                >
                  Create Event
                </Button>
              </div>

              {/* Legal Clauses */}
              <EventLegalSection />
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default EventSettings;
