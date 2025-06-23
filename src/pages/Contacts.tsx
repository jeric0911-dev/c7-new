import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import ContactsHeader from '@/components/contacts/ContactsHeader';
import ContactsGrid from '@/components/contacts/ContactsGrid';
import ContactProfileDialog from '@/components/contacts/ContactProfileDialog';
import NoteToSelfDialog from '@/components/contacts/NoteToSelfDialog';
import FooterNavigation from '@/components/FooterNavigation';

interface Contact {
  id: string;
  name: string;
  profession: string;
  image?: string;
  mission?: string;
  eventTitle?: string;
  link?: string;
}

const contactsData: Contact[] = [
  { 
    id: '1', 
    name: 'Sarah Chen', 
    profession: 'Software Developer', 
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    mission: 'Passionate about creating innovative solutions that bridge the gap between technology and human needs. I believe in building software that makes a meaningful impact on people\'s lives.',
    eventTitle: 'Surge 2025',
    link: 'https://github.com/sarahchen'
  },
  { 
    id: '2', 
    name: 'Marcus Johnson', 
    profession: 'Graphic Designer', 
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    mission: 'Dedicated to visual storytelling that inspires and connects people. My goal is to create designs that not only look beautiful but also communicate powerful messages.',
    eventTitle: 'Creative Summit 2024',
    link: 'https://behance.net/marcusjohnson'
  },
  { 
    id: '3', 
    name: 'Elena Rodriguez', 
    profession: 'Artist', 
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    mission: 'Through my art, I aim to explore the depths of human emotion and experience. I believe art has the power to heal, inspire, and bring communities together.',
    eventTitle: 'Art Connect 2024',
    link: 'https://instagram.com/elenarodriguezart'
  },
  { 
    id: '4', 
    name: 'David Kim', 
    profession: 'Musician', 
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    mission: 'Music is my universal language. I create melodies that transcend boundaries and bring people together, fostering connection and understanding through sound.',
    eventTitle: 'Music Fest 2024',
    link: 'https://soundcloud.com/davidkimmusic'
  },
  { 
    id: '5', 
    name: 'Rachel Green', 
    profession: 'Writer', 
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
    mission: 'Words have the power to change the world. I write to give voice to the voiceless and to share stories that matter, inspiring others to take action.',
    eventTitle: 'Writers Conference 2024',
    link: 'https://medium.com/@rachelgreen'
  },
  { 
    id: '6', 
    name: 'Alex Thompson', 
    profession: 'Photographer', 
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    mission: 'I capture moments that tell stories and preserve memories. Through my lens, I aim to show the beauty in everyday life and document the human experience.',
    eventTitle: 'Photo Expo 2024',
    link: 'https://flickr.com/alexthompsonphoto'
  },
  { 
    id: '7', 
    name: 'Maya Patel', 
    profession: 'UX Designer', 
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    mission: 'Creating user experiences that are intuitive, accessible, and delightful. I believe good design should make technology invisible and empower users to achieve their goals effortlessly.',
    eventTitle: 'UX Summit 2024',
    link: 'https://dribbble.com/mayapatel'
  },
  { 
    id: '8', 
    name: 'James Wilson', 
    profession: 'Data Scientist', 
    image: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
    mission: 'Using data to uncover insights that drive positive change. I\'m passionate about leveraging analytics to solve complex problems and make data-driven decisions that benefit society.',
    eventTitle: 'Data Con 2024',
    link: 'https://linkedin.com/in/jameswilson'
  },
];

const Contacts = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showMissions, setShowMissions] = useState(false);
  const [favoriteContacts, setFavoriteContacts] = useState<Set<string>>(
    new Set(contactsData.map(contact => contact.id)) // All contacts are in favorites by default
  );
  const [isNoteDialogOpen, setIsNoteDialogOpen] = useState(false);
  const [noteContact, setNoteContact] = useState<Contact | null>(null);

  const filteredContacts = contactsData.filter(contact =>
    favoriteContacts.has(contact.id) && (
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
  }, {} as Record<string, Contact[]>);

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

  const handleRemoveFromContacts = (contact: Contact) => {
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
    // For now, we'll use the same dialog since it already has camera functionality
    setNoteContact(contact);
    setIsNoteDialogOpen(true);
    toast({
      title: "Camera Ready",
      description: `Take a photo for ${contact.name}. You can also add a note.`
    });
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
          onViewProfile={handleViewProfile}
          onDirectMessage={handleDirectMessage}
          onMeetupRequest={handleMeetupRequest}
          onRemoveFromContacts={handleRemoveFromContacts}
          onNoteToSelf={handleNoteToSelf}
          onCameraCapture={handleCameraCapture}
        />
      </div>

      <ContactProfileDialog
        isOpen={isProfileOpen}
        onClose={() => {
          setIsProfileOpen(false);
          setSelectedContact(null);
        }}
        contact={selectedContact}
      />

      <NoteToSelfDialog
        isOpen={isNoteDialogOpen}
        onClose={() => {
          setIsNoteDialogOpen(false);
          setNoteContact(null);
        }}
        contact={noteContact}
      />

      <FooterNavigation />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Contacts;
