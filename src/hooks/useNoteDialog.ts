
import { useState, useEffect, useCallback } from 'react';
import { useNotesAndMedia } from './useNotesAndMedia';

interface Contact {
  id: string;
  name: string;
  profession: string;
  image?: string;
  mission?: string;
  eventTitle?: string;
  link?: string;
}

interface SavedMedia {
  id: string;
  type: 'image' | 'video';
  url: string;
  timestamp: string;
}

export const useNoteDialog = (isOpen: boolean, contact: Contact | null) => {
  const [note, setNote] = useState('');
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [savedMedia, setSavedMedia] = useState<SavedMedia[]>([]);
  const { saveContactData, getContactData } = useNotesAndMedia();

  // Load existing data when dialog opens
  useEffect(() => {
    console.log('Dialog state changed:', { isOpen, contactId: contact?.id });
    if (isOpen && contact) {
      const existingData = getContactData(contact.id);
      console.log('Loading existing data:', existingData);
      
      if (existingData) {
        setNote(existingData.note);
        setSavedMedia(existingData.media);
        setIsEditingNote(!existingData.note.trim());
      } else {
        setNote('');
        setSavedMedia([]);
        setIsEditingNote(true);
      }
    } else if (!isOpen) {
      // Reset state when dialog closes
      setNote('');
      setSavedMedia([]);
      setIsEditingNote(false);
    }
  }, [isOpen, contact?.id, getContactData]);

  // Memoized handlers to prevent unnecessary re-renders
  const handleNoteChange = useCallback((newNote: string) => {
    console.log('Note updated:', newNote.length);
    setNote(newNote);
  }, []);

  const handleStartEdit = useCallback(() => {
    console.log('Start editing');
    setIsEditingNote(true);
  }, []);

  const handleFinishEdit = useCallback(() => {
    console.log('Finish editing');
    setIsEditingNote(false);
  }, []);

  const handleCancelEdit = useCallback(() => {
    console.log('Cancel editing');
    setIsEditingNote(false);
    if (contact) {
      const existingData = getContactData(contact.id);
      setNote(existingData?.note || '');
    }
  }, [contact, getContactData]);

  const handleSave = useCallback((onClose: () => void) => {
    if (!contact) return;

    saveContactData(contact.id, note, savedMedia);
    onClose();
  }, [contact, note, savedMedia, saveContactData]);

  return {
    note,
    isEditingNote,
    savedMedia,
    setSavedMedia,
    handleNoteChange,
    handleStartEdit,
    handleFinishEdit,
    handleCancelEdit,
    handleSave
  };
};
