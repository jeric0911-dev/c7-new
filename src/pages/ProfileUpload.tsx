
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';
import ProfilePictureModal from '@/components/ProfilePictureModal';
import ProfileImageUpload from '@/components/profile/ProfileImageUpload';
import ProfileVideoUpload from '@/components/profile/ProfileVideoUpload';
import ProfileFormFields from '@/components/profile/ProfileFormFields';
import ProfileSettings from '@/components/profile/ProfileSettings';

const ProfileUpload = () => {
  const navigate = useNavigate();
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [profileVideo, setProfileVideo] = useState<File | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    profession: '',
    mission: '',
    intro: '',
    link: ''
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
              <ProfileImageUpload
                profileImage={profileImage}
                onImageUpload={handleImageUpload}
                onImageClick={() => setIsProfileModalOpen(true)}
              />

              {/* Form Fields */}
              <ProfileFormFields
                formData={formData}
                onInputChange={handleInputChange}
              />

              {/* Video Upload Section */}
              <ProfileVideoUpload
                profileVideo={profileVideo}
                onVideoUpload={handleVideoUpload}
              />

              {/* Profile Settings Switches */}
              <ProfileSettings
                settings={settings}
                onSettingChange={handleSettingChange}
              />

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
