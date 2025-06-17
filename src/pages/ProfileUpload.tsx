import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import FooterNavigation from '@/components/FooterNavigation';
import ProfilePictureModal from '@/components/ProfilePictureModal';
import ProfileImageUpload from '@/components/profile/ProfileImageUpload';
import ProfileVideoUpload from '@/components/profile/ProfileVideoUpload';
import ProfileFormFields from '@/components/profile/ProfileFormFields';
import ProfileSettings from '@/components/profile/ProfileSettings';

const ProfileUpload = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [profileVideo, setProfileVideo] = useState<File | null>(null);
  const [profileVideoUrl, setProfileVideoUrl] = useState<string | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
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

  // Load existing profile data when component mounts
  useEffect(() => {
    const loadProfile = async () => {
      if (!user) return;
      
      setIsLoadingProfile(true);
      try {
        console.log('Loading profile for user:', user.id);
        
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (error && error.code !== 'PGRST116') { // PGRST116 is "not found" error
          console.error('Error loading profile:', error);
          toast({
            title: "Error loading profile",
            description: error.message,
            variant: "destructive"
          });
          return;
        }

        if (data) {
          console.log('Profile loaded:', data);
          
          // Populate form data - using safe property access
          setFormData({
            name: (data as any).name || '',
            profession: (data as any).profession || '',
            mission: (data as any).mission || '',
            intro: (data as any).intro || '',
            link: (data as any).link || ''
          });

          // Populate settings - using safe property access
          setSettings({
            allowDirectMessages: (data as any).allow_dm ?? true,
            allowMeetupRequests: (data as any).allow_meetup_requests ?? true,
            allowAddToContacts: (data as any).allow_add_to_contacts ?? true
          });

          // Set profile image if it exists
          if ((data as any).photo) {
            setProfileImage((data as any).photo);
          }

          // Set profile video URL if it exists
          if ((data as any).video_url) {
            setProfileVideoUrl((data as any).video_url);
          }
        }
      } catch (error) {
        console.error('Unexpected error loading profile:', error);
      } finally {
        setIsLoadingProfile(false);
      }
    };

    loadProfile();
  }, [user, toast]);

  const uploadVideoToSupabase = async (file: File): Promise<string | null> => {
    try {
      console.log('Starting video upload process...');
      console.log('File details:', {
        name: file.name,
        size: file.size,
        type: file.type
      });

      const fileExt = file.name.split('.').pop();
      const fileName = `${user?.id}_${Date.now()}.${fileExt}`;
      const filePath = `profile-videos/${fileName}`;

      console.log('Uploading video to Supabase Storage:', filePath);

      const { data, error: uploadError } = await supabase.storage
        .from('profile-media')
        .upload(filePath, file);

      if (uploadError) {
        console.error('Error uploading video:', uploadError);
        toast({
          title: "Video Upload Failed",
          description: uploadError.message,
          variant: "destructive"
        });
        return null;
      }

      console.log('Upload successful, data:', data);

      // Get the public URL
      const { data: { publicUrl } } = supabase.storage
        .from('profile-media')
        .getPublicUrl(filePath);

      console.log('Video uploaded successfully, public URL:', publicUrl);
      return publicUrl;
    } catch (error) {
      console.error('Unexpected error uploading video:', error);
      toast({
        title: "Video Upload Failed",
        description: "An unexpected error occurred while uploading the video.",
        variant: "destructive"
      });
      return null;
    }
  };

  const deleteVideoFromSupabase = async (videoUrl: string) => {
    try {
      // Extract file path from URL
      const urlParts = videoUrl.split('/');
      const filePath = urlParts.slice(-2).join('/'); // Get last two parts: folder/filename
      
      console.log('Deleting video from Supabase Storage:', filePath);

      const { error } = await supabase.storage
        .from('profile-media')
        .remove([filePath]);

      if (error) {
        console.error('Error deleting video:', error);
      } else {
        console.log('Video deleted successfully');
      }
    } catch (error) {
      console.error('Unexpected error deleting video:', error);
    }
  };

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
        setProfileVideoUrl(null); // Clear existing URL when new file is selected
      };
      video.src = URL.createObjectURL(file);
    }
  };

  const handleVideoDelete = async () => {
    // Delete from Supabase Storage if there's an existing video URL
    if (profileVideoUrl) {
      await deleteVideoFromSupabase(profileVideoUrl);
    }
    
    setProfileVideo(null);
    setProfileVideoUrl(null);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: "Authentication Error",
        description: "You must be logged in to create a profile.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    try {
      console.log('Updating profile for user:', user.id);
      console.log('Profile video file:', profileVideo);
      console.log('Existing video URL:', profileVideoUrl);
      
      let videoUrl = profileVideoUrl; // Keep existing video URL if no new video

      // Upload new video if one was selected
      if (profileVideo) {
        console.log('New video file detected, uploading...');
        // Delete old video if it exists
        if (profileVideoUrl) {
          console.log('Deleting old video:', profileVideoUrl);
          await deleteVideoFromSupabase(profileVideoUrl);
        }
        
        const uploadedVideoUrl = await uploadVideoToSupabase(profileVideo);
        if (uploadedVideoUrl) {
          videoUrl = uploadedVideoUrl;
          console.log('Video uploaded successfully, new URL:', videoUrl);
        } else {
          console.error('Failed to upload video');
          // Don't proceed if video upload failed
          toast({
            title: "Profile Update Failed",
            description: "Failed to upload video. Please try again.",
            variant: "destructive"
          });
          setIsLoading(false);
          return;
        }
      }

      // Prepare the profile data using correct column names
      const profileData = {
        name: formData.name,
        profession: formData.profession,
        link: formData.link,
        mission: formData.mission,
        intro: formData.intro,
        photo: profileImage,
        video_url: videoUrl,
        allow_dm: settings.allowDirectMessages,
        allow_meetup_requests: settings.allowMeetupRequests,
        allow_add_to_contacts: settings.allowAddToContacts,
        email: user.email,
        updated_at: new Date().toISOString()
      };

      console.log('Profile data to save:', profileData);
      console.log('Video URL being saved:', videoUrl);

      // Update the profiles table
      const { data, error } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          ...profileData
        })
        .select();

      if (error) {
        console.error('Error updating profile:', error);
        toast({
          title: "Profile Update Failed",
          description: error.message,
          variant: "destructive"
        });
        return;
      }

      console.log('Profile updated successfully:', data);
      console.log('Saved video_url in database:', (data?.[0] as any)?.video_url);

      toast({
        title: "Profile Saved Successfully!",
        description: "Your profile has been updated.",
      });

      // Clear the file input after successful upload
      setProfileVideo(null);

      // Navigate to browse events or welcome page
      navigate('/browse-events');

    } catch (error) {
      console.error('Unexpected error updating profile:', error);
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading state while profile is being loaded
  if (isLoadingProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-400 mx-auto mb-4"></div>
          <p className="text-purple-400">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              My Profile
            </h1>
            <div className="">
          </div>
            <p className="text-gray-400 text-sm">
              Update your C7Llnk profile information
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
                profileVideoUrl={profileVideoUrl}
                onVideoUpload={handleVideoUpload}
                onVideoDelete={handleVideoDelete}
              />

              {/* Profile Settings Switches */}
              <ProfileSettings
                settings={settings}
                onSettingChange={handleSettingChange}
              />

              {/* Save Button */}
              <div className="pt-4">
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg shadow-lg transition-all duration-300"
                  disabled={isLoading}
                >
                  {isLoading ? "Updating Profile..." : "Update Profile"}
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
