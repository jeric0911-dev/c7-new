
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import EventCreateHeader from '@/components/event/EventCreateHeader';
import EventImageUpload from '@/components/event/EventImageUpload';
import EventBasicInfo from '@/components/event/EventBasicInfo';
import EventAdminProfile from '@/components/event/EventAdminProfile';
import EventSettingsSection from '@/components/event/EventSettingsSection';

const EventCreate = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const eventId = searchParams.get('eventId');
  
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

  useEffect(() => {
    // If no eventId is provided, redirect to home
    if (!eventId) {
      navigate('/');
    }
  }, [eventId, navigate]);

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

  const generateQRCode = (eventId: string, eventName: string) => {
    const eventUrl = `https://app.lovable.dev/event/${eventId}`;
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(eventUrl)}`;
    
    // Store event data in localStorage (in real app this would be in database)
    const eventData = {
      id: eventId,
      name: eventName || 'Untitled Event',
      location: formData.location || 'TBD',
      date: eventStartDate?.toISOString() || new Date().toISOString(),
      qrCodeUrl,
      eventUrl,
      headerImage,
      ...switches
    };
    
    localStorage.setItem(`event-${eventId}`, JSON.stringify(eventData));
    return { qrCodeUrl, eventUrl };
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!eventId) {
      toast({
        title: "Error",
        description: "No event ID found. Please try creating the event again.",
        variant: "destructive"
      });
      return;
    }

    if (!formData.eventName.trim()) {
      toast({
        title: "Event Name Required",
        description: "Please enter a name for your event.",
        variant: "destructive"
      });
      return;
    }

    console.log('Event created:', { eventId, ...formData, eventStartDate, ...switches });
    
    // Generate QR code and store event data
    const { qrCodeUrl, eventUrl } = generateQRCode(eventId, formData.eventName);
    
    toast({
      title: "Event Created Successfully!",
      description: "Your QR code has been generated.",
    });
    
    // Navigate to QR code page with event data
    navigate(`/event/qr-code?eventId=${eventId}&qrCode=${encodeURIComponent(qrCodeUrl)}&eventUrl=${encodeURIComponent(eventUrl)}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark">
      <EventCreateHeader />

      {/* Main Content */}
      <div className="px-6 pb-6">
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground text-center">Event Information</CardTitle>
            {eventId && (
              <p className="text-sm text-muted-foreground text-center">Event ID: {eventId}</p>
            )}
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
                  Generate QR Code & Complete Event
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
