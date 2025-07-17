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

export const useAllProfiles = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProfiles = async () => {
      setIsLoading(true);
      try {
        console.log('Loading all user profiles...');
        console.log('Current user ID:', user?.id);

        // Get all profiles from the database
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error loading profiles:', error);

          // Check if it's a permission issue
          if (error.code === '42501' || error.message.includes('permission')) {
            console.log('Permission issue detected. This might be due to RLS policies.');
            toast({
              title: "Permission Issue",
              description: "Unable to load other profiles. Please check database permissions.",
              variant: "destructive"
            });
          } else {
            toast({
              title: "Error loading profiles",
              description: error.message,
              variant: "destructive"
            });
          }
          return;
        }

        if (data) {
          console.log('All profiles loaded:', data.length, 'profiles');
          console.log('Profile IDs:', data.map(p => p.id));
          console.log('Profile names:', data.map(p => p.name));

          // Filter out the current user's profile
          const otherProfiles = user ? data.filter(profile => profile.id !== user.id) : data;
          console.log('Other profiles (excluding current user):', otherProfiles.length);

          setProfiles(otherProfiles as UserProfile[]);
        } else {
          console.log('No profiles found');
          setProfiles([]);
        }
      } catch (error) {
        console.error('Unexpected error loading profiles:', error);
        toast({
          title: "Unexpected Error",
          description: "Failed to load profiles. Please try again.",
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadProfiles();
  }, [user, toast]);

  return {
    profiles,
    isLoading
  };
}; 