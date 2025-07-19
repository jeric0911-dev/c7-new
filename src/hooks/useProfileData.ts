
import { useState, useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { FormData, Settings } from '@/types/profile';

export const useProfileData = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const hasLoadedInitially = useRef(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const originalData = useRef<{ formData: FormData; settings: Settings } | null>(null);
  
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

  // Auto-save to localStorage
  useEffect(() => {
    const autoSave = setTimeout(() => {
      if (hasUnsavedChanges) {
        localStorage.setItem('profile-draft', JSON.stringify({
          formData,
          settings,
          timestamp: Date.now()
        }));
        console.log('Auto-saved profile draft');
      }
    }, 2000);

    return () => clearTimeout(autoSave);
  }, [formData, settings, hasUnsavedChanges]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('profile-draft');
    if (savedDraft && !hasLoadedInitially.current) {
      try {
        const parsed = JSON.parse(savedDraft);
        const savedTime = parsed.timestamp;
        const timeDiff = Date.now() - savedTime;
        
        // Only restore if saved within last hour
        if (timeDiff < 3600000) {
          console.log('Restoring profile draft from localStorage');
          setFormData(parsed.formData || formData);
          setSettings(parsed.settings || settings);
          setHasUnsavedChanges(true);
        }
      } catch (error) {
        console.error('Error parsing saved draft:', error);
        localStorage.removeItem('profile-draft');
      }
    }
  }, []);

  // Track changes to detect unsaved work
  const updateFormData = (newData: FormData) => {
    setFormData(newData);
    if (originalData.current) {
      const hasChanges = JSON.stringify(newData) !== JSON.stringify(originalData.current.formData);
      setHasUnsavedChanges(hasChanges);
    }
  };

  const updateSettings = (newSettings: Settings) => {
    setSettings(newSettings);
    if (originalData.current) {
      const hasChanges = JSON.stringify(newSettings) !== JSON.stringify(originalData.current.settings);
      setHasUnsavedChanges(hasChanges);
    }
  };

  useEffect(() => {
    const loadProfile = async () => {
      // Handle case where no user exists
      if (!user) {
        console.log('No user found, finishing profile load');
        setIsLoadingProfile(false);
        hasLoadedInitially.current = true;
        return;
      }

      if (hasLoadedInitially.current) return;
      
      setIsLoadingProfile(true);
      try {
        console.log('Loading profile for user:', user.id);
        
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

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
          
          const loadedFormData = {
            name: (data as any).name || '',
            profession: (data as any).profession || '',
            mission: (data as any).mission || '',
            intro: (data as any).intro || '',
            link: (data as any).link || ''
          };

          const loadedSettings = {
            allowDirectMessages: (data as any).allow_dm ?? true,
            allowMeetupRequests: (data as any).allow_meetup_requests ?? true,
            allowAddToContacts: (data as any).allow_add_to_contacts ?? true
          };

          // Only update if user hasn't started typing (no unsaved changes)
          if (!hasUnsavedChanges) {
            setFormData(loadedFormData);
            setSettings(loadedSettings);
          }

          // Store original data for comparison
          originalData.current = {
            formData: loadedFormData,
            settings: loadedSettings
          };

          if ((data as any).photo) {
            setProfileImage((data as any).photo);
          }

          if ((data as any).video_url) {
            setProfileVideoUrl((data as any).video_url);
          }
        } else {
          console.log('No profile found, user can create a new one');
        }
        
        hasLoadedInitially.current = true;
      } catch (error) {
        console.error('Unexpected error loading profile:', error);
        toast({
          title: "Error loading profile",
          description: "Failed to load profile data. Please try again.",
          variant: "destructive"
        });
      } finally {
        setIsLoadingProfile(false);
      }
    };

    loadProfile();
  }, [user, toast, hasUnsavedChanges]);

  // Warn before leaving with unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = 'You have unsaved changes. Are you sure you want to leave?';
        return e.returnValue;
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const clearDraft = () => {
    localStorage.removeItem('profile-draft');
    setHasUnsavedChanges(false);
    console.log('Cleared profile draft');
  };

  return {
    isLoadingProfile,
    formData,
    setFormData: updateFormData,
    settings,
    setSettings: updateSettings,
    profileImage,
    setProfileImage,
    profileVideoUrl,
    setProfileVideoUrl,
    hasUnsavedChanges,
    clearDraft
  };
};
