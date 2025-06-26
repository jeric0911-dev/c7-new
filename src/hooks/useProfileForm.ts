
import { FormData, Settings } from '@/types/profile';

export const useProfileForm = (
  formData: FormData,
  setFormData: React.Dispatch<React.SetStateAction<FormData>>,
  settings: Settings,
  setSettings: React.Dispatch<React.SetStateAction<Settings>>
) => {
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

  return {
    handleInputChange,
    handleSettingChange
  };
};
