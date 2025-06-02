
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Upload, User, ArrowLeft, MapPin, FileText, Plus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EventCreate = () => {
  const navigate = useNavigate();
  const [headerImage, setHeaderImage] = useState<string | null>(null);
  const [newsImages, setNewsImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    eventName: '',
    location: '',
  });
  const [eventDetails, setEventDetails] = useState<Array<{ description: string; images: string[] }>>([
    { description: '', images: [] }
  ]);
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

  const handleDetailImageUpload = (event: React.ChangeEvent<HTMLInputElement>, detailIndex: number) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = e => {
          setEventDetails(prev => 
            prev.map((detail, index) => 
              index === detailIndex 
                ? { ...detail, images: [...detail.images, e.target?.result as string] }
                : detail
            )
          );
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

  const handleDetailChange = (index: number, value: string) => {
    setEventDetails(prev => 
      prev.map((detail, i) => 
        i === index ? { ...detail, description: value } : detail
      )
    );
  };

  const addEventDetail = () => {
    if (eventDetails.length < 10) {
      setEventDetails(prev => [...prev, { description: '', images: [] }]);
    }
  };

  const removeEventDetail = (index: number) => {
    if (eventDetails.length > 1) {
      setEventDetails(prev => prev.filter((_, i) => i !== index));
    }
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
      eventDetails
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

              {/* Event Details (unified News and Info) */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-foreground flex items-center gap-2">
                    <FileText size={16} />
                    Event Details
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Details and images uploaded will appear in the Event News feed for all attendees to see.
                  </p>
                </div>

                {/* Event Details Entries */}
                <div className="space-y-4">
                  {eventDetails.map((detail, index) => (
                    <div key={index} className="space-y-3 p-4 border border-border rounded-lg">
                      <div className="flex items-center justify-between">
                        <Label className="text-foreground">Detail {index + 1}</Label>
                        {eventDetails.length > 1 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeEventDetail(index)}
                            className="text-muted-foreground hover:text-foreground"
                          >
                            <X size={16} />
                          </Button>
                        )}
                      </div>
                      
                      <Textarea
                        value={detail.description}
                        onChange={e => handleDetailChange(index, e.target.value)}
                        placeholder="Add event detail, news, and information..."
                        className="bg-input border-border text-foreground placeholder-muted-foreground min-h-[100px]"
                      />

                      {/* Images Upload for this detail */}
                      <div className="space-y-2">
                        <Label className="text-foreground text-sm">Upload Images</Label>
                        <div className="border-2 border-dashed border-border rounded-lg p-3">
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => handleDetailImageUpload(e, index)}
                            className="hidden"
                            id={`detail-images-${index}`}
                          />
                          <Label htmlFor={`detail-images-${index}`} className="cursor-pointer">
                            <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                              <Upload size={16} />
                              <span className="text-sm">Click to upload images</span>
                            </div>
                          </Label>
                          {detail.images.length > 0 && (
                            <div className="grid grid-cols-3 gap-2 mt-3">
                              {detail.images.map((image, imgIndex) => (
                                <img
                                  key={imgIndex}
                                  src={image}
                                  alt={`Detail ${index + 1} image ${imgIndex + 1}`}
                                  className="w-full h-16 object-cover rounded"
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Add Detail Button */}
                  {eventDetails.length < 10 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={addEventDetail}
                      className="w-full border-border text-foreground hover:bg-accent"
                    >
                      <Plus size={16} className="mr-2" />
                      Add Event Detail ({eventDetails.length}/10)
                    </Button>
                  )}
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
