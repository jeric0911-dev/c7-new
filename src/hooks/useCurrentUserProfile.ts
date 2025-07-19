
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export interface UserProfile {
  id: string;
  name: string | null;
  profession: string | null;
  mission: string | null;
  intro: string | null;
  link: string | null;
  photo: string | null;
  video_url: string | null;
  allow_dm: boolean | null;
  allow_meetup_requests: boolean | null;
  allow_add_to_contacts: boolean | null;
  email: string | null;
  qr_code_url: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export const useCurrentUserProfile = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      if (!user) {
        console.log('No user found for current user profile');
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        console.log('Loading current user profile for:', user.id);

        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        if (error && error.code !== 'PGRST116') {
          console.error('Error loading current user profile:', error);
          toast({
            title: "Error loading profile",
            description: error.message,
            variant: "destructive"
          });
          return;
        }

        if (data) {
          console.log('Current user profile loaded:', data);
          setProfile(data as UserProfile);
        } else {
          console.log('No profile found for current user');
        }
      } catch (error) {
        console.error('Unexpected error loading current user profile:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, [user, toast]);

  return {
    profile,
    isLoading
  };
};
