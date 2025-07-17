import { useState, useEffect, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';

export const useFavoriteContacts = () => {
  const { toast } = useToast();
  const [favoriteContacts, setFavoriteContacts] = useState<Set<string>>(new Set());

  // Load favorite contacts from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('favoriteContacts');
    if (saved) {
      try {
        const contactIds = JSON.parse(saved);
        setFavoriteContacts(new Set(contactIds));
      } catch (error) {
        console.error('Error loading favorite contacts:', error);
      }
    }
  }, []);

  // Save favorite contacts to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('favoriteContacts', JSON.stringify(Array.from(favoriteContacts)));
  }, [favoriteContacts]);

  const toggleFavorite = useCallback((contactId: string, contactName: string) => {
    const newFavorites = new Set(favoriteContacts);
    if (favoriteContacts.has(contactId)) {
      newFavorites.delete(contactId);
      setFavoriteContacts(newFavorites);
      toast({
        title: "Contact Removed",
        description: `${contactName} has been removed from your contacts.`
      });
    } else {
      newFavorites.add(contactId);
      setFavoriteContacts(newFavorites);
      toast({
        title: "Contact Added",
        description: `${contactName} has been added to your contacts.`
      });
    }
  }, [favoriteContacts, toast]);

  const isFavorite = useCallback((contactId: string) => {
    return favoriteContacts.has(contactId);
  }, [favoriteContacts]);

  const addToFavorites = useCallback((contactId: string, contactName: string) => {
    if (!favoriteContacts.has(contactId)) {
      const newFavorites = new Set(favoriteContacts);
      newFavorites.add(contactId);
      setFavoriteContacts(newFavorites);
      toast({
        title: "Contact Added",
        description: `${contactName} has been added to your contacts.`
      });
    }
  }, [favoriteContacts, toast]);

  const removeFromFavorites = useCallback((contactId: string, contactName: string) => {
    if (favoriteContacts.has(contactId)) {
      const newFavorites = new Set(favoriteContacts);
      newFavorites.delete(contactId);
      setFavoriteContacts(newFavorites);
      toast({
        title: "Contact Removed",
        description: `${contactName} has been removed from your contacts.`
      });
    }
  }, [favoriteContacts, toast]);

  return {
    favoriteContacts,
    toggleFavorite,
    isFavorite,
    addToFavorites,
    removeFromFavorites
  };
}; 