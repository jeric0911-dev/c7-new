
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Upload, User, ArrowLeft, FileText, Plus, X, Heart, MessageCircle, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

const EventSettings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [eventDetails, setEventDetails] = useState<Array<{ description: string; images: string[] }>>([
    { description: '', images: [] }
  ]);

  // Sample news feed posts
  const [newsFeedPosts] = useState([
    {
      id: 1,
      content: "Welcome to Surge 2025! We're excited to have you join us for this year's event. Check out the schedule and don't miss our keynote speakers.",
      timestamp: "2 hours ago",
      likes: 24,
      comments: 8,
      shares: 3,
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=200&fit=crop"
    },
    {
      id: 2,
      content: "Event Schedule Update: Please note that the networking session has been moved to the main hall. Coffee will be served starting at 9 AM.",
      timestamp: "5 hours ago",
      likes: 15,
      comments: 3,
      shares: 1
    },
    {
      id: 3,
      content: "Parking Information: Free parking is available in the west lot. Please display your event badge on your dashboard.",
      timestamp: "1 day ago",
      likes: 8,
      comments: 2,
      shares: 0
    }
  ]);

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

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Event settings:', {
      eventDetails
    });
    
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
          <CardHeader>
            <CardTitle className="text-card-foreground text-center">Event Configuration</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateEvent} className="space-y-6">
              {/* Admin Profile Display */}
              <div className="space-y-2">
                <Label className="text-foreground">Event Admin</Label>
                <div className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg border border-border">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      <User size={12} />
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-foreground font-medium">Admin</span>
                </div>
              </div>

              {/* Live News Feed */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-foreground text-lg font-semibold">Live News Feed</Label>
                  <p className="text-sm text-muted-foreground">
                    Your posted news and updates will appear here in real-time for all attendees to see.
                  </p>
                </div>

                {/* News Feed Posts */}
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {newsFeedPosts.map((post) => (
                    <div key={post.id} className="bg-secondary/10 border border-border rounded-lg p-4">
                      {/* Post Header */}
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src="" />
                          <AvatarFallback className="bg-muted text-muted-foreground">
                            <User size={12} />
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground">Admin</p>
                          <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                        </div>
                      </div>

                      {/* Post Content */}
                      <p className="text-sm text-foreground mb-3">{post.content}</p>

                      {/* Post Image */}
                      {post.image && (
                        <img 
                          src={post.image} 
                          alt="Post content"
                          className="w-full h-32 object-cover rounded-lg mb-3"
                        />
                      )}

                      {/* Post Actions */}
                      <div className="flex items-center gap-4 pt-3 border-t border-border">
                        <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground text-xs">
                          <Heart size={14} />
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground text-xs">
                          <MessageCircle size={14} />
                          <span>{post.comments}</span>
                        </button>
                        <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground text-xs">
                          <Share2 size={14} />
                          <span>{post.shares}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Event Details (unified News and Info) */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-foreground flex items-center gap-2">
                    <FileText size={16} />
                    Post Live News
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    No one else can post to your event news feed except Admin.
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

export default EventSettings;
