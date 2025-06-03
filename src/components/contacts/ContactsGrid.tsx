
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import ContactCard from './ContactCard';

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
  onViewProfile: (contact: Contact) => void;
  onDirectMessage: (contact: Contact) => void;
  onMeetupRequest: (contact: Contact) => void;
  onRemoveFromContacts: (contact: Contact) => void;
}

const ContactsGrid = ({
  groupedContacts,
  showMissions,
  onViewProfile,
  onDirectMessage,
  onMeetupRequest,
  onRemoveFromContacts
}: ContactsGridProps) => {
  return (
    <div className="space-y-8">
      {Object.entries(groupedContacts).map(([profession, contacts]) => (
        <div key={profession} className="space-y-4">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold text-purple-300">
              {profession} ({contacts.length})
            </h2>
            <Button
              variant="ghost"
              size="sm"
              className="p-1 h-8 w-8 text-purple-400 hover:text-purple-300 hover:bg-purple-800/30"
              title="Play video"
            >
              <Play size={16} fill="currentColor" />
            </Button>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {contacts.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                showMissions={showMissions}
                onViewProfile={onViewProfile}
                onDirectMessage={onDirectMessage}
                onMeetupRequest={onMeetupRequest}
                onRemoveFromContacts={onRemoveFromContacts}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactsGrid;
