
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import ContactCard from './ContactCard';
import VideoPlayerModal from './VideoPlayerModal';

interface Contact {
  id: string;
  name: string;
  profession: string;
  image?: string;
  mission?: string;
  eventTitle?: string;
}

interface ContactsGridProps {
  groupedContacts: Record<string, Contact[]>;
  showMissions: boolean;
  isFavorite: (contactId: string) => boolean;
  onViewProfile: (contact: Contact) => void;
  onDirectMessage: (contact: Contact) => void;
  onMeetupRequest: (contact: Contact) => void;
  onRemoveFromContacts: (contact: Contact) => void;
  onNoteToSelf: (contact: Contact) => void;
  onCameraCapture: (contact: Contact) => void;
}

const ContactsGrid = ({
  groupedContacts,
  showMissions,
  isFavorite,
  onViewProfile,
  onDirectMessage,
  onMeetupRequest,
  onRemoveFromContacts,
  onNoteToSelf,
  onCameraCapture
}: ContactsGridProps) => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedProfession, setSelectedProfession] = useState('');
  const { toast } = useToast();

  const hasContacts = Object.keys(groupedContacts).length > 0;

  const handleVideoClick = (profession: string) => {
    setSelectedProfession(profession);
    setIsVideoModalOpen(true);
  };

  const handleShareProfession = (profession: string) => {
    toast({
      title: "Profession Shared",
      description: `${profession} contacts have been shared to the C7Link network.`
    });
    console.log('Sharing profession:', profession);
  };

  if (!hasContacts) {
    return (
      <Card className="bg-card border-border backdrop-blur-sm">
        <CardContent className="text-center py-12">
          <p className="text-muted-foreground">No contacts found matching your search.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {Object.entries(groupedContacts).map(([profession, contacts]) => (
        <Card key={profession} className="bg-card border-border backdrop-blur-sm mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-card-foreground text-lg">{profession}</CardTitle>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleVideoClick(profession)}
                  className="p-2 h-10 w-10 rounded-full text-purple-400 hover:text-purple-300 hover:bg-purple-800/30 border border-purple-400 transition-all hover:scale-110"
                  title="Play video"
                >
                  <Play size={16} fill="currentColor" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleShareProfession(profession)}
                  className="p-2 h-10 w-10 rounded-full text-blue-400 hover:text-blue-300 hover:bg-blue-800/30 border border-blue-400 transition-all hover:scale-110"
                  title="Share profession contacts"
                >
                  <Share2 size={16} />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {contacts.map((contact) => (
                <ContactCard
                  key={contact.id}
                  contact={contact}
                  showMissions={showMissions}
                  isFavorite={isFavorite(contact.id)}
                  onViewProfile={onViewProfile}
                  onDirectMessage={onDirectMessage}
                  onMeetupRequest={onMeetupRequest}
                  onRemoveFromContacts={onRemoveFromContacts}
                  onNoteToSelf={onNoteToSelf}
                  onCameraCapture={onCameraCapture}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      ))}

      <VideoPlayerModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        profession={selectedProfession}
      />
    </>
  );
};

export default ContactsGrid;
