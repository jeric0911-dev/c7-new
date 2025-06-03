import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import { Upload, User, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';
import ProfilePictureModal from '@/components/ProfilePictureModal';

const ProfileUpload = () => {
  const navigate = useNavigate();
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [profileVideo, setProfileVideo] = useState<File | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    profession: '',
    mission: '',
    intro: ''
  });
  const [settings, setSettings] = useState({
    allowDirectMessages: true,
    allowMeetupRequests: true,
    allowAddToContacts: true
  });

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = e => {
        setProfileImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Check if file is a video
      if (!file.type.startsWith('video/')) {
        alert('Please select a video file');
        return;
      }
      
      // Check if video is under 1 minute (60 seconds)
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.onloadedmetadata = () => {
        if (video.duration > 60) {
          alert('Video must be 1 minute or less');
          return;
        }
        setProfileVideo(file);
      };
      video.src = URL.createObjectURL(file);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSettingChange = (setting: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Profile data:', {
      ...formData,
      profileImage,
      profileVideo,
      settings
    });
    // Handle form submission here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Create Profile
            </h1>
            <div className="">
          </div>
            <p className="text-gray-400 text-sm">
              Set up your C7Llnk profile
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6">
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground text-center">Profile Information</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Profile Image Upload */}
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <Avatar 
                    className="w-48 h-48 cursor-pointer"
                    onClick={() => profileImage && setIsProfileModalOpen(true)}
                  >
                    <AvatarImage src={profileImage || undefined} />
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      <User size={64} />
                    </AvatarFallback>
                  </Avatar>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" id="profile-image" />
                </div>
                <Label htmlFor="profile-image" className="text-center">
                  <Button type="button" variant="outline" className="bg-secondary border-border text-secondary-foreground hover:bg-accent" asChild>
                    <span className="flex items-center gap-2 cursor-pointer">
                      <Upload size={16} />
                      Upload Photo
                    </span>
                  </Button>
                </Label>
              </div>

              {/* Name Field */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground">
                  Name
                </Label>
                <Input id="name" type="text" value={formData.name} onChange={e => handleInputChange('name', e.target.value)} placeholder="Enter your full name" className="bg-input border-border text-foreground placeholder-muted-foreground" />
              </div>

              {/* Profession or Skills Field */}
              <div className="space-y-2">
                <Label htmlFor="profession" className="text-foreground">
                  Profession or Skills
                </Label>
                <Input id="profession" type="text" value={formData.profession} onChange={e => handleInputChange('profession', e.target.value)} placeholder="e.g., Software Developer, Artist, Musician" className="bg-input border-border text-foreground placeholder-muted-foreground" />
              </div>

              {/* Video Upload Section */}
              <div className="space-y-2">
                <Label htmlFor="profile-video" className="text-foreground">
                  1 Min Video Introduction (Optional)
                </Label>
                <div className="flex flex-col items-center space-y-4">
                  {profileVideo ? (
                    <div className="w-full max-w-md">
                      <video 
                        controls 
                        className="w-full rounded-lg border border-purple-500/30"
                        src={URL.createObjectURL(profileVideo)}
                      />
                      <p className="text-sm text-muted-foreground mt-2 text-center">
                        {profileVideo.name}
                      </p>
                    </div>
                  ) : (
                    <div className="w-full max-w-md h-48 border-2 border-dashed border-purple-500/30 rounded-lg flex flex-col items-center justify-center bg-secondary/10">
                      <Video size={48} className="text-purple-400 mb-2" />
                      <p className="text-muted-foreground text-center mb-2">Upload a 1-minute video</p>
                      <p className="text-xs text-muted-foreground text-center">MP4, MOV, AVI up to 1 minute</p>
                    </div>
                  )}
                  
                  <input 
                    type="file" 
                    accept="video/*" 
                    onChange={handleVideoUpload} 
                    className="hidden" 
                    id="profile-video" 
                  />
                  
                  <Label htmlFor="profile-video" className="text-center">
                    <Button type="button" variant="outline" className="bg-secondary border-border text-secondary-foreground hover:bg-accent" asChild>
                      <span className="flex items-center gap-2 cursor-pointer">
                        <Video size={16} />
                        {profileVideo ? 'Change Video' : 'Upload Video'}
                      </span>
                    </Button>
                  </Label>
                </div>
              </div>

              {/* Why are you here? Field */}
              <div className="space-y-2">
                <Label htmlFor="mission" className="text-foreground">
                  Why are you here? Mission Statement
                </Label>
                <Textarea 
                  id="mission" 
                  value={formData.mission} 
                  onChange={e => handleInputChange('mission', e.target.value)} 
                  placeholder="Share your mission, purpose, or what drives you..." 
                  className="bg-input border-border text-foreground placeholder-muted-foreground min-h-[100px]" 
                  maxLength={200}
                />
                <p className="text-xs text-muted-foreground text-right">
                  {formData.mission.length}/200 characters
                </p>
              </div>

              {/* Who are you looking to meet? Field */}
              <div className="space-y-2">
                <Label htmlFor="intro" className="text-foreground">
                  Who are you looking to meet?
                </Label>
                <Textarea id="intro" value={formData.intro} onChange={e => handleInputChange('intro', e.target.value)} placeholder="Name some people, skills or passions you're looking for at this event." className="bg-input border-border text-foreground placeholder-muted-foreground min-h-[120px]" />
              </div>

              {/* Profile Settings Switches */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-foreground">Allow Direct Messages</Label>
                  </div>
                  <Switch
                    checked={settings.allowDirectMessages}
                    onCheckedChange={(checked) => handleSettingChange('allowDirectMessages', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-foreground">Allow Meetup Requests</Label>
                  </div>
                  <Switch
                    checked={settings.allowMeetupRequests}
                    onCheckedChange={(checked) => handleSettingChange('allowMeetupRequests', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-foreground">Allow Add to Contacts</Label>
                  </div>
                  <Switch
                    checked={settings.allowAddToContacts}
                    onCheckedChange={(checked) => handleSettingChange('allowAddToContacts', checked)}
                  />
                </div>
              </div>

              {/* Upload Button */}
              <div className="pt-4">
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg shadow-lg transition-all duration-300">
                  Create Profile
                </Button>
              </div>

              {/* User Agreement and Privacy Policy */}
              <div className="text-center text-xs text-muted-foreground space-y-1">
                <p>
                  By creating a profile, you agree to our{' '}
                  <button
                    type="button"
                    onClick={() => navigate('/user-agreement')}
                    className="text-primary hover:underline cursor-pointer"
                  >
                    User Agreement
                  </button>
                  {' '}and{' '}
                  <button
                    type="button"
                    onClick={() => navigate('/user-agreement')}
                    className="text-primary hover:underline cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Profile Picture Modal */}
      <ProfilePictureModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        imageSrc={profileImage || undefined}
        name={formData.name || 'Profile Picture'}
      />

      {/* Footer Navigation */}
      <FooterNavigation />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default ProfileUpload;
