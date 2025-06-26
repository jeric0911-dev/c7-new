
import { useCallback } from 'react';
import { FormData, Settings } from '@/types/profile';

export const useProfileForm = (
  formData: FormData,
  setFormData: React.Dispatch<React.SetStateAction<FormData>>,
  settings: Settings,
  setSettings: React.Dispatch<React.SetStateAction<Settings>>
) => {
  const handleInputChange = useCallback((field: string, value: string) => {
    console.log(`Updating ${field}:`, value);
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, [setFormData]);

  const handleSettingChange = useCallback((setting: string, value: boolean) => {
    console.log(`Updating setting ${setting}:`, value);
    setSettings(prev => ({
      ...prev,
      [setting]: value
    }));
  }, [setSettings]);

  return {
    handleInputChange,
    handleSettingChange
  };
};
