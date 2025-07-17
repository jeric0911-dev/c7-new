
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

interface SavedMedia {
  id: string;
  type: 'image' | 'video';
  url: string;
  timestamp: string;
}

interface ContactData {
  note: string;
  media: SavedMedia[];
  timestamp: string;
}

type ContactsData = Record<string, ContactData>;

export const useNotesAndMedia = () => {
  const [contactsData, setContactsData] = useState<ContactsData>({});
  const { user } = useAuth();

  // Load data from Supabase on mount
  useEffect(() => {
    if (!user) return;

    const loadData = async () => {
      try {
        const { data, error } = await supabase
          .from('user_notes_media')
          .select('*')
          .eq('user_id', user.id);

        if (error) throw error;

        const formattedData: ContactsData = {};
        data?.forEach((item) => {
          formattedData[item.contact_id] = {
            note: item.note || '',
            media: (item.media as unknown as SavedMedia[]) || [],
            timestamp: item.updated_at
          };
        });

        setContactsData(formattedData);
      } catch (error) {
        console.error('Error loading contacts data:', error);
      }
    };

    loadData();
  }, [user]);

  const saveContactData = useCallback(async (contactId: string, note: string, media: SavedMedia[]) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('user_notes_media')
        .upsert({
          user_id: user.id,
          contact_id: contactId,
          note,
          media: media as any
        });

      if (error) throw error;

      setContactsData(prev => ({
        ...prev,
        [contactId]: {
          note,
          media,
          timestamp: new Date().toISOString()
        }
      }));
    } catch (error) {
      console.error('Error saving contact data:', error);
    }
  }, [user]);

  const getContactData = useCallback((contactId: string): ContactData | null => {
    return contactsData[contactId] || null;
  }, [contactsData]);

  const hasNotes = useCallback((contactId: string): boolean => {
    const data = contactsData[contactId];
    return Boolean(data?.note?.trim());
  }, [contactsData]);

  const hasMedia = useCallback((contactId: string): boolean => {
    const data = contactsData[contactId];
    return Boolean(data?.media?.length > 0);
  }, [contactsData]);

  return {
    saveContactData,
    getContactData,
    hasNotes,
    hasMedia
  };
};
