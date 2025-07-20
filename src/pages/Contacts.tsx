import { useState, useEffect } from 'react';
import ContactsHeader from '@/components/contacts/ContactsHeader';
import ContactsGrid from '@/components/contacts/ContactsGrid';
import ContactProfileDialog from '@/components/contacts/ContactProfileDialog';
import NoteToSelfDialog from '@/components/contacts/NoteToSelfDialog';
import FooterNavigation from '@/components/FooterNavigation';
import { useContactActions } from '@/hooks/useContactActions';
import { useNotesAndMedia } from '@/hooks/useNotesAndMedia';
import { useFavoriteContacts } from '@/hooks/useFavoriteContacts';
import { getContactsData, syncContactsFromProfiles, Contact } from '@/services/contactsService';
import { useAllProfiles } from '@/hooks/useAllProfiles';
import { useAuth } from '@/contexts/AuthContext';
import FloatingQRButton from '@/components/FloatingQRButton';

const Contacts = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showMissions, setShowMissions] = useState(false);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const { user } = useAuth();

  const { favoriteContacts, toggleFavorite, isFavorite } = useFavoriteContacts();
  const { profiles: allProfiles } = useAllProfiles();

  // Initialize the notes and media hook to ensure localStorage is ready
  useNotesAndMedia();

  // Load contacts and sync from profiles
  useEffect(() => {
    const loadContacts = async () => {
      if (user) {
        if (allProfiles.length > 0) {
          await syncContactsFromProfiles(allProfiles, user.id);
        }
        const contactsData = await getContactsData(user.id);
        setContacts(contactsData);
      }
    };

    loadContacts();
  }, [allProfiles, user]);

  const {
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
  } = useContactActions();

  const filteredContacts = contacts.filter(contact =>
    isFavorite(contact.id) && (
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.profession.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const groupedContacts = filteredContacts.reduce((acc, contact) => {
    const profession = contact.profession;
    if (!acc[profession]) {
      acc[profession] = [];
    }
    acc[profession].push(contact);
    return acc;
  }, {} as Record<string, typeof contacts>);

  const handleRemoveFromContactsWrapper = (contact: any) => {
    toggleFavorite(contact.id, contact.name);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-20">
      <ContactsHeader
        contactsCount={favoriteContacts.size}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        showMissions={showMissions}
        onToggleMissions={() => setShowMissions(!showMissions)}
      />

      <div className="px-6 pb-6">
        <ContactsGrid
          groupedContacts={groupedContacts}
          showMissions={showMissions}
          isFavorite={isFavorite}
          onViewProfile={handleViewProfile}
          onDirectMessage={handleDirectMessage}
          onMeetupRequest={handleMeetupRequest}
          onRemoveFromContacts={handleRemoveFromContactsWrapper}
          onNoteToSelf={handleNoteToSelf}
          onCameraCapture={handleCameraCapture}
        />
      </div>

      <ContactProfileDialog
        isOpen={isProfileOpen}
        onClose={closeProfileDialog}
        contact={selectedContact}
      />

      <NoteToSelfDialog
        isOpen={isNoteDialogOpen}
        onClose={closeNoteDialog}
        contact={noteContact}
      />

      <FooterNavigation />

      {/* Floating QR Scanner Button */}
      <FloatingQRButton />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Contacts;
