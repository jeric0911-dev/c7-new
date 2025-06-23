
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

interface Contact {
  id: string;
  name: string;
  profession: string;
  image?: string;
  mission?: string;
  eventTitle?: string;
  link?: string;
}

export const useContactActions = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNoteDialogOpen, setIsNoteDialogOpen] = useState(false);
  const [noteContact, setNoteContact] = useState<Contact | null>(null);

  const handleViewProfile = (contact: Contact) => {
    setSelectedContact(contact);
    setIsProfileOpen(true);
  };

  const handleDirectMessage = (contact: Contact) => {
    console.log('Send direct message to:', contact.name);
    navigate('/direct-message');
  };

  const handleMeetupRequest = (contact: Contact) => {
    console.log('Send meetup request to:', contact.name);
    navigate('/meetup-request');
  };

  const handleRemoveFromContacts = (contact: Contact, favoriteContacts: Set<string>, setFavoriteContacts: (contacts: Set<string>) => void) => {
    const newFavorites = new Set(favoriteContacts);
    newFavorites.delete(contact.id);
    setFavoriteContacts(newFavorites);
    toast({
      title: "Contact Removed",
      description: `${contact.name} has been removed from your C7Link contacts.`,
    });
  };

  const handleNoteToSelf = (contact: Contact) => {
    setNoteContact(contact);
    setIsNoteDialogOpen(true);
  };

  const handleCameraCapture = (contact: Contact) => {
    console.log('Camera capture for:', contact.name);
    setNoteContact(contact);
    setIsNoteDialogOpen(true);
    toast({
      title: "Camera Ready",
      description: `Take a photo for ${contact.name}. You can also add a note.`
    });
  };

  const closeProfileDialog = () => {
    setIsProfileOpen(false);
    setSelectedContact(null);
  };

  const closeNoteDialog = () => {
    setIsNoteDialogOpen(false);
    setNoteContact(null);
  };

  return {
    selectedContact,
    isProfileOpen,
    isNoteDialogOpen,
    noteContact,
    handleViewProfile,
    handleDirectMessage,
    handleMeetupRequest,
    handleRemoveFromContacts,
    handleNoteToSelf,
    handleCameraCapture,
    closeProfileDialog,
    closeNoteDialog
  };
};
