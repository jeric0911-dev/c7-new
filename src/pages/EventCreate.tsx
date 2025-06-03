
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import EventCreateHeader from '@/components/event/EventCreateHeader';
import EventImageUpload from '@/components/event/EventImageUpload';
import EventBasicInfo from '@/components/event/EventBasicInfo';
import EventAdminProfile from '@/components/event/EventAdminProfile';
import EventSettingsSection from '@/components/event/EventSettingsSection';

const EventCreate = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [headerImage, setHeaderImage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    eventName: '',
    location: '',
  });
  const [eventStartDate, setEventStartDate] = useState<Date | undefined>(undefined);
  const [switches, setSwitches] = useState({
    allowDirectMessaging: false,
    publicEvent: true,
    allowEarlyNetworking: false
  });

  const handleHeaderImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = e => {
        setHeaderImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSwitchChange = (field: string, value: boolean) => {
    setSwitches(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Event created:', { ...formData, eventStartDate, ...switches });
    
    toast({
      title: "Event Created",
      description: "Your event has been created successfully!",
    });
    
    navigate('/livenewsstream');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark">
      <EventCreateHeader />

      {/* Main Content */}
      <div className="px-6 pb-6">
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground text-center">Event Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleNext} className="space-y-6">
              <EventImageUpload 
                headerImage={headerImage} 
                onImageUpload={handleHeaderImageUpload} 
              />

              <EventBasicInfo
                formData={formData}
                eventStartDate={eventStartDate}
                onInputChange={handleInputChange}
                onDateChange={setEventStartDate}
              />

              <EventAdminProfile />

              <EventSettingsSection
                switches={switches}
                onSwitchChange={handleSwitchChange}
              />

              {/* Create Event Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg shadow-lg transition-all duration-300"
                >
                  Create Event & Start Live Stream
                </Button>
              </div>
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

export default EventCreate;
