
import { useState, useEffect, useCallback } from 'react';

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

  // Load data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('contactsNotesAndMedia');
    if (saved) {
      try {
        setContactsData(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading contacts data:', error);
      }
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('contactsNotesAndMedia', JSON.stringify(contactsData));
  }, [contactsData]);

  const saveContactData = useCallback((contactId: string, note: string, media: SavedMedia[]) => {
    setContactsData(prev => ({
      ...prev,
      [contactId]: {
        note,
        media,
        timestamp: new Date().toISOString()
      }
    }));
  }, []);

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
