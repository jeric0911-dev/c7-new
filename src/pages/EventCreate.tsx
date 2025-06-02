
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Upload, User, ArrowLeft, MapPin, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EventCreate = () => {
  const navigate = useNavigate();
  const [headerImage, setHeaderImage] = useState<string | null>(null);
  const [newsImages, setNewsImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    eventName: '',
    location: '',
    eventDescription: ''
  });
  const [switches, setSwitches] = useState({
    allowDirectMessaging: false,
    enableNotifications: false,
    publicEvent: true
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

  const handleNewsImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = e => {
          setNewsImages(prev => [...prev, e.target?.result as string]);
        };
        reader.readAsDataURL(file);
      });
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Event data:', {
      ...formData,
      ...switches,
      headerImage,
      newsImages
    });
    // Handle form submission here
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
            <form onSubmit={handleSubmit} className="space-y-6">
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

              {/* Event Settings - moved below Event Admin */}
              <div className="space-y-4">
                <Label className="text-foreground">Event Settings</Label>
                <div className="space-y-4">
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
                  <div className="flex items-center justify-between">
                    <Label htmlFor="notifications" className="text-foreground">
                      Enable notifications
                    </Label>
                    <Switch
                      id="notifications"
                      checked={switches.enableNotifications}
                      onCheckedChange={(checked) => handleSwitchChange('enableNotifications', checked)}
                    />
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

              {/* Event Description (unified News and Info) */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="eventDescription" className="text-foreground flex items-center gap-2">
                    <FileText size={16} />
                    Event Description
                  </Label>
                  <Textarea
                    id="eventDescription"
                    value={formData.eventDescription}
                    onChange={e => handleInputChange('eventDescription', e.target.value)}
                    placeholder="Add event description, news, and information..."
                    className="bg-input border-border text-foreground placeholder-muted-foreground min-h-[120px]"
                  />
                </div>

                {/* Images Upload */}
                <div className="space-y-2">
                  <Label className="text-foreground">Upload Images</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-4">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleNewsImageUpload}
                      className="hidden"
                      id="event-images"
                    />
                    <Label htmlFor="event-images" className="cursor-pointer">
                      <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                        <Upload size={20} />
                        <span>Click to upload images</span>
                      </div>
                    </Label>
                    {newsImages.length > 0 && (
                      <div className="grid grid-cols-3 gap-2 mt-4">
                        {newsImages.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`Event image ${index + 1}`}
                            className="w-full h-20 object-cover rounded"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Instructions Text */}
              <div className="bg-secondary/10 border border-border rounded-lg p-4">
                <p className="text-foreground text-sm leading-relaxed">
                  After you upload your event, you must download your QR code and overhead slide. This QR code is only valid for your one event. If you host this event weekly and want a permit QR code, please contact us.
                </p>
              </div>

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
