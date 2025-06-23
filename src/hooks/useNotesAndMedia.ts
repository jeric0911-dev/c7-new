
import { useState, useEffect } from 'react';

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

  const saveContactData = (contactId: string, note: string, media: SavedMedia[]) => {
    setContactsData(prev => ({
      ...prev,
      [contactId]: {
        note,
        media,
        timestamp: new Date().toISOString()
      }
    }));
  };

  const getContactData = (contactId: string): ContactData | null => {
    return contactsData[contactId] || null;
  };

  const hasNotes = (contactId: string): boolean => {
    const data = contactsData[contactId];
    return Boolean(data?.note?.trim());
  };

  const hasMedia = (contactId: string): boolean => {
    const data = contactsData[contactId];
    return Boolean(data?.media?.length > 0);
  };

  return {
    saveContactData,
    getContactData,
    hasNotes,
    hasMedia
  };
};
