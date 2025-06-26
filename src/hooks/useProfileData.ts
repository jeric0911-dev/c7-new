
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { FormData, Settings } from '@/types/profile';

export const useProfileData = () => {
  const { toast } = useToast();
  const { user } = useAuth();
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
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [profileVideoUrl, setProfileVideoUrl] = useState<string | null>(null);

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

  return {
    isLoadingProfile,
    formData,
    setFormData,
    settings,
    setSettings,
    profileImage,
    setProfileImage,
    profileVideoUrl,
    setProfileVideoUrl
  };
};
