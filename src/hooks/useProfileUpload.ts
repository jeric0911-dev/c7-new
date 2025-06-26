
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { VideoUploadService } from '@/services/videoUploadService';

interface FormData {
  name: string;
  profession: string;
  mission: string;
  intro: string;
  link: string;
}

interface Settings {
  allowDirectMessages: boolean;
  allowMeetupRequests: boolean;
  allowAddToContacts: boolean;
}

export const useProfileUpload = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [profileVideo, setProfileVideo] = useState<File | null>(null);
  const [profileVideoUrl, setProfileVideoUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    profession: '',
    mission: '',
    intro: '',
    link: ''
  });
  const [settings, setSettings] = useState<Settings>({
    allowDirectMessages: true,
    allowMeetupRequests: true,
    allowAddToContacts: true
  });

  // Load existing profile data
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

        if (error && error.code !== 'PGRST116') {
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
          
          setFormData({
            name: (data as any).name || '',
            profession: (data as any).profession || '',
            mission: (data as any).mission || '',
            intro: (data as any).intro || '',
            link: (data as any).link || ''
          });

          setSettings({
            allowDirectMessages: (data as any).allow_dm ?? true,
            allowMeetupRequests: (data as any).allow_meetup_requests ?? true,
            allowAddToContacts: (data as any).allow_add_to_contacts ?? true
          });

          if ((data as any).photo) {
            setProfileImage((data as any).photo);
          }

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
      if (!file.type.startsWith('video/')) {
        alert('Please select a video file');
        return;
      }
      
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.onloadedmetadata = () => {
        if (video.duration > 60) {
          alert('Video must be 1 minute or less');
          return;
        }
        setProfileVideo(file);
        setProfileVideoUrl(null);
      };
      video.src = URL.createObjectURL(file);
    }
  };

  const handleVideoDelete = async () => {
    if (profileVideoUrl) {
      await VideoUploadService.deleteVideo(profileVideoUrl);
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
      
      let videoUrl = profileVideoUrl;

      if (profileVideo) {
        console.log('New video file detected, uploading...');
        if (profileVideoUrl) {
          console.log('Deleting old video:', profileVideoUrl);
          await VideoUploadService.deleteVideo(profileVideoUrl);
        }
        
        try {
          const uploadedVideoUrl = await VideoUploadService.uploadVideo(profileVideo, user.id);
          if (uploadedVideoUrl) {
            videoUrl = uploadedVideoUrl;
            console.log('Video uploaded successfully, new URL:', videoUrl);
          }
        } catch (error) {
          console.error('Failed to upload video:', error);
          toast({
            title: "Profile Update Failed",
            description: "Failed to upload video. Please try again.",
            variant: "destructive"
          });
          setIsLoading(false);
          return;
        }
      }

      // Generate unique QR code for the user's profile
      const userProfileUrl = `${window.location.origin}/profile/${user.id}`;
      const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(userProfileUrl)}`;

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
        email: user.email, // Ensure email is saved
        qr_code_url: qrCodeUrl, // Save the unique QR code URL
        updated_at: new Date().toISOString()
      };

      console.log('Profile data to save:', profileData);
      console.log('Video URL being saved:', videoUrl);
      console.log('QR Code URL being saved:', qrCodeUrl);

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
      console.log('Saved qr_code_url in database:', (data?.[0] as any)?.qr_code_url);

      toast({
        title: "Profile Saved Successfully!",
        description: "Your profile has been updated with a unique QR code.",
      });

      setProfileVideo(null);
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

  return {
    profileImage,
    profileVideo,
    profileVideoUrl,
    isLoading,
    isLoadingProfile,
    formData,
    settings,
    handleImageUpload,
    handleVideoUpload,
    handleVideoDelete,
    handleInputChange,
    handleSettingChange,
    handleSubmit
  };
};
