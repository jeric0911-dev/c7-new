
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { VideoUploadService } from '@/services/videoUploadService';
import { FormData, Settings } from '@/types/profile';

export const useProfileSubmit = (
  profileImage: string | null,
  profileVideo: File | null,
  profileVideoUrl: string | null,
  formData: FormData,
  settings: Settings,
  clearDraft?: () => void
) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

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

        // Check storage access before attempting upload
        const hasStorageAccess = await VideoUploadService.checkStorageAccess();
        if (!hasStorageAccess) {
          toast({
            title: "Storage Not Available",
            description: "Video storage is not properly configured. Please contact support.",
            variant: "destructive"
          });
          setIsLoading(false);
          return;
        }

        if (profileVideoUrl) {
          console.log('Deleting old video:', profileVideoUrl);
          try {
            await VideoUploadService.deleteVideo(profileVideoUrl);
          } catch (error) {
            console.warn('Failed to delete old video, continuing with upload:', error);
          }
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
            title: "Video Upload Failed",
            description: error instanceof Error ? error.message : "Failed to upload video. Please try again.",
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
        email: user.email,
        qr_code_url: qrCodeUrl,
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

      // Clear the draft from localStorage after successful save
      if (clearDraft) {
        clearDraft();
      }

      toast({
        title: "Profile Saved Successfully!",
        description: profileVideo ? "Your profile has been updated with a new video and unique QR code." : "Your profile has been updated with a unique QR code.",
      });

      navigate('/event');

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
    isLoading,
    handleSubmit
  };
};
