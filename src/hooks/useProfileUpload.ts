
import { useProfileData } from './useProfileData';
import { useProfileForm } from './useProfileForm';
import { useProfileMedia } from './useProfileMedia';
import { useProfileSubmit } from './useProfileSubmit';

export const useProfileUpload = () => {
  const {
    isLoadingProfile,
    formData,
    setFormData,
    settings,
    setSettings,
    profileImage,
    setProfileImage,
    profileVideoUrl,
    setProfileVideoUrl
  } = useProfileData();

  const { handleInputChange, handleSettingChange } = useProfileForm(
    formData,
    setFormData,
    settings,
    setSettings
  );

  const {
    profileVideo,
    handleImageUpload,
    handleVideoUpload,
    handleVideoDelete
  } = useProfileMedia(
    profileImage,
    setProfileImage,
    profileVideoUrl,
    setProfileVideoUrl
  );

  const { isLoading, handleSubmit } = useProfileSubmit(
    profileImage,
    profileVideo,
    profileVideoUrl,
    formData,
    settings
  );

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
