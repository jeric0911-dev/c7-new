
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Upload, User, ArrowLeft, Camera, X, FileVideo, FileText, Mic, MicOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

const EventSettings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [postContent, setPostContent] = useState('');
  const [postFiles, setPostFiles] = useState<Array<{url: string, type: 'image' | 'video' | 'pdf', name: string}>>([]);
  const [isRecording, setIsRecording] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, fileType: 'image' | 'video' | 'pdf') => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = e => {
          setPostFiles(prev => [...prev, {
            url: e.target?.result as string,
            type: fileType,
            name: file.name
          }]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeFile = (index: number) => {
    setPostFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleVoiceRecording = () => {
    if (isRecording) {
      // Stop recording logic would go here
      setIsRecording(false);
      toast({
        title: "Recording Stopped",
        description: "Voice recording has been processed.",
      });
    } else {
      // Start recording logic would go here
      setIsRecording(true);
      toast({
        title: "Recording Started",
        description: "Speak now to convert to text.",
      });
    }
  };

  const handleCreatePost = () => {
    if (postContent.trim() || postFiles.length > 0) {
      console.log('Creating post:', { content: postContent, files: postFiles });
      toast({
        title: "Post Created",
        description: "Your post has been added to the news feed!",
      });
      setPostContent('');
      setPostFiles([]);
    }
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Event settings:', {
      postContent,
      postFiles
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
            <CardTitle className="text-card-foreground text-center">Live News Feed</CardTitle>
            <p className="text-sm text-muted-foreground text-center">
              No one else can post to your event news feed except Admin.
            </p>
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

              {/* Facebook-style Post Creator */}
              <div className="space-y-4">
                <div className="bg-secondary/10 border border-border rounded-lg p-4">
                  {/* Post Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-muted text-muted-foreground">
                        <User size={16} />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Textarea
                        value={postContent}
                        onChange={e => setPostContent(e.target.value)}
                        placeholder="Post news, updates, event details or even literary PDF's."
                        className="bg-input border-border text-foreground placeholder-muted-foreground min-h-[60px] resize-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
                      />
                    </div>
                  </div>

                  {/* Files Preview */}
                  {postFiles.length > 0 && (
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {postFiles.map((file, index) => (
                        <div key={index} className="relative">
                          {file.type === 'image' && (
                            <img
                              src={file.url}
                              alt={`Post image ${index + 1}`}
                              className="w-full h-32 object-cover rounded-lg"
                            />
                          )}
                          {file.type === 'video' && (
                            <div className="w-full h-32 bg-gray-800 rounded-lg flex items-center justify-center">
                              <FileVideo size={32} className="text-gray-400" />
                              <span className="text-xs text-gray-400 ml-2">{file.name}</span>
                            </div>
                          )}
                          {file.type === 'pdf' && (
                            <div className="w-full h-32 bg-red-900/20 rounded-lg flex items-center justify-center">
                              <FileText size={32} className="text-red-400" />
                              <span className="text-xs text-gray-400 ml-2">{file.name}</span>
                            </div>
                          )}
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1 hover:bg-black/70"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Post Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div className="flex items-center gap-4">
                      {/* Photo Upload */}
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => handleFileUpload(e, 'image')}
                        className="hidden"
                        id="post-images"
                      />
                      <Label htmlFor="post-images" className="cursor-pointer">
                        <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                          <Camera size={20} />
                          <span className="text-sm font-medium">Photo</span>
                        </div>
                      </Label>

                      {/* Video Upload */}
                      <input
                        type="file"
                        accept="video/*"
                        multiple
                        onChange={(e) => handleFileUpload(e, 'video')}
                        className="hidden"
                        id="post-videos"
                      />
                      <Label htmlFor="post-videos" className="cursor-pointer">
                        <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                          <FileVideo size={20} />
                          <span className="text-sm font-medium">Video</span>
                        </div>
                      </Label>

                      {/* PDF Upload */}
                      <input
                        type="file"
                        accept=".pdf"
                        multiple
                        onChange={(e) => handleFileUpload(e, 'pdf')}
                        className="hidden"
                        id="post-pdfs"
                      />
                      <Label htmlFor="post-pdfs" className="cursor-pointer">
                        <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                          <FileText size={20} />
                          <span className="text-sm font-medium">PDF</span>
                        </div>
                      </Label>

                      {/* Voice to Text */}
                      <button
                        type="button"
                        onClick={handleVoiceRecording}
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
                        <span className="text-sm font-medium">
                          {isRecording ? 'Stop' : 'Voice'}
                        </span>
                      </button>
                    </div>
                    
                    <Button
                      type="button"
                      onClick={handleCreatePost}
                      disabled={!postContent.trim() && postFiles.length === 0}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground px-6"
                    >
                      Post
                    </Button>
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

export default EventSettings;
