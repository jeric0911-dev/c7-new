import { useState, useEffect, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export const useFavoriteContacts = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [favoriteContacts, setFavoriteContacts] = useState<Set<string>>(new Set());

  // Load favorite contacts from Supabase on mount
  useEffect(() => {
    if (!user) return;

    const loadFavorites = async () => {
      try {
        const { data, error } = await supabase
          .from('user_favorite_contacts')
          .select('contact_id')
          .eq('user_id', user.id);

        if (error) throw error;

        const contactIds = data?.map(item => item.contact_id) || [];
        setFavoriteContacts(new Set(contactIds));
      } catch (error) {
        console.error('Error loading favorite contacts:', error);
      }
    };

    loadFavorites();
  }, [user]);

  const toggleFavorite = useCallback(async (contactId: string, contactName: string) => {
    if (!user) return;

    try {
      if (favoriteContacts.has(contactId)) {
        // Remove from favorites
        const { error } = await supabase
          .from('user_favorite_contacts')
          .delete()
          .eq('user_id', user.id)
          .eq('contact_id', contactId);

        if (error) throw error;

        const newFavorites = new Set(favoriteContacts);
        newFavorites.delete(contactId);
        setFavoriteContacts(newFavorites);
        toast({
          title: "Contact Removed",
          description: `${contactName} has been removed from your contacts.`
        });
      } else {
        // Add to favorites
        const { error } = await supabase
          .from('user_favorite_contacts')
          .insert({
            user_id: user.id,
            contact_id: contactId,
            contact_name: contactName
          });

        if (error) throw error;

        const newFavorites = new Set(favoriteContacts);
        newFavorites.add(contactId);
        setFavoriteContacts(newFavorites);
        toast({
          title: "Contact Added",
          description: `${contactName} has been added to your contacts.`
        });
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      toast({
        title: "Error",
        description: "Failed to update contact. Please try again.",
        variant: "destructive"
      });
    }
  }, [favoriteContacts, toast, user]);

  const isFavorite = useCallback((contactId: string) => {
    return favoriteContacts.has(contactId);
  }, [favoriteContacts]);

  const addToFavorites = useCallback(async (contactId: string, contactName: string) => {
    if (!user || favoriteContacts.has(contactId)) return;

    try {
      const { error } = await supabase
        .from('user_favorite_contacts')
        .insert({
          user_id: user.id,
          contact_id: contactId,
          contact_name: contactName
        });

      if (error) throw error;

      const newFavorites = new Set(favoriteContacts);
      newFavorites.add(contactId);
      setFavoriteContacts(newFavorites);
      toast({
        title: "Contact Added",
        description: `${contactName} has been added to your contacts.`
      });
    } catch (error) {
      console.error('Error adding to favorites:', error);
    }
  }, [favoriteContacts, toast, user]);

  const removeFromFavorites = useCallback(async (contactId: string, contactName: string) => {
    if (!user || !favoriteContacts.has(contactId)) return;

    try {
      const { error } = await supabase
        .from('user_favorite_contacts')
        .delete()
        .eq('user_id', user.id)
        .eq('contact_id', contactId);

      if (error) throw error;

      const newFavorites = new Set(favoriteContacts);
      newFavorites.delete(contactId);
      setFavoriteContacts(newFavorites);
      toast({
        title: "Contact Removed",
        description: `${contactName} has been removed from your contacts.`
      });
    } catch (error) {
      console.error('Error removing from favorites:', error);
    }
  }, [favoriteContacts, toast, user]);

  return {
    favoriteContacts,
    toggleFavorite,
    isFavorite,
    addToFavorites,
    removeFromFavorites
  };
}; 