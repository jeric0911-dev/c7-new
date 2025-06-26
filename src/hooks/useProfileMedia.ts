
import { useState } from 'react';
import { VideoUploadService } from '@/services/videoUploadService';

export const useProfileMedia = (
  profileImage: string | null,
  setProfileImage: React.Dispatch<React.SetStateAction<string | null>>,
  profileVideoUrl: string | null,
  setProfileVideoUrl: React.Dispatch<React.SetStateAction<string | null>>
) => {
  const [profileVideo, setProfileVideo] = useState<File | null>(null);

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

  return {
    profileVideo,
    handleImageUpload,
    handleVideoUpload,
    handleVideoDelete
  };
};
