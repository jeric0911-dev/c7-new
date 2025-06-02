import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Upload, User, ArrowLeft, MapPin, Calendar as CalendarIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const EventCreate = () => {
  const navigate = useNavigate();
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
    console.log('Event basic info:', { ...formData, eventStartDate, ...switches });
    navigate('/event/settings');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => navigate('/event')} className="text-gray-400 hover:text-white p-2">
            <ArrowLeft size={24} />
          </Button>
          <div className="relative">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Create Event
            </h1>
            <p className="text-gray-400 text-sm">
              Set up your new event
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6">
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground text-center">Event Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleNext} className="space-y-6">
              {/* Header Image Upload */}
              <div className="space-y-4">
                <Label className="text-foreground">Header Image</Label>
                <div className="relative h-32 w-full border-2 border-dashed border-border rounded-lg overflow-hidden">
                  {headerImage ? (
                    <img src={headerImage} alt="Event header" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      <div className="text-center">
                        <Upload size={32} className="mx-auto mb-2" />
                        <p>Upload header image</p>
                      </div>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleHeaderImageUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    id="header-image"
                  />
                </div>
              </div>

              {/* Event Name Field */}
              <div className="space-y-2">
                <Label htmlFor="eventName" className="text-foreground">
                  Event Name
                </Label>
                <Input
                  id="eventName"
                  type="text"
                  value={formData.eventName}
                  onChange={e => handleInputChange('eventName', e.target.value)}
                  placeholder="Enter event name"
                  className="bg-input border-border text-foreground placeholder-muted-foreground"
                />
              </div>

              {/* Location Field */}
              <div className="space-y-2">
                <Label htmlFor="location" className="text-foreground flex items-center gap-2">
                  <MapPin size={16} />
                  Location
                </Label>
                <Input
                  id="location"
                  type="text"
                  value={formData.location}
                  onChange={e => handleInputChange('location', e.target.value)}
                  placeholder="Enter event location"
                  className="bg-input border-border text-foreground placeholder-muted-foreground"
                />
              </div>

              {/* Event Start Date Field */}
              <div className="space-y-2">
                <Label className="text-foreground flex items-center gap-2">
                  <CalendarIcon size={16} />
                  Event Start Date
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal bg-input border-border text-foreground",
                        !eventStartDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {eventStartDate ? format(eventStartDate, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={eventStartDate}
                      onSelect={setEventStartDate}
                      disabled={(date) => date < new Date()}
                      initialFocus
                      className="p-3 pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Admin Profile Display */}
              <div className="space-y-2">
                <Label className="text-foreground">Event Admin</Label>
                <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg border border-border">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      <User size={20} />
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-foreground font-medium">Admin</span>
                </div>
              </div>

              {/* Event Settings */}
              <div className="space-y-4">
                <Label className="text-foreground">Event Settings</Label>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="early-networking" className="text-foreground">
                        Allow Early Event Networking
                      </Label>
                      <Switch
                        id="early-networking"
                        checked={switches.allowEarlyNetworking}
                        onCheckedChange={(checked) => handleSwitchChange('allowEarlyNetworking', checked)}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      The Crowd can start creating profiles and linking up before the event if they scan the QR code on your website or are sent the link. (Note: Scammers and Spammers may enter early also if you don't protect your event QR code.) If you don't click the button then the QR code will activate on the start date of the event.
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="direct-messaging" className="text-foreground">
                        Allow direct messaging to Admin
                      </Label>
                      <Switch
                        id="direct-messaging"
                        checked={switches.allowDirectMessaging}
                        onCheckedChange={(checked) => handleSwitchChange('allowDirectMessaging', checked)}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      You may experience high messaging volumes if activated. We recommend you put all itinerary and common Q&A information in your news feed.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="public-event" className="text-foreground">
                        Make Event Public
                      </Label>
                      <Switch
                        id="public-event"
                        checked={switches.publicEvent}
                        onCheckedChange={(checked) => handleSwitchChange('publicEvent', checked)}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Public Events are posted to our homepage. The Crowd must still scan the QR code onsite to join, but this lets folks know C7Link is available
                    </p>
                  </div>
                </div>
              </div>

              {/* Next Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg shadow-lg transition-all duration-300"
                >
                  Next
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
