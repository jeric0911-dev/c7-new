
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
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
  const hasContacts = Object.keys(groupedContacts).length > 0;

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
            <CardTitle className="text-card-foreground text-lg">{profession}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
          </CardContent>
        </Card>
      ))}
    </>
  );
};

export default ContactsGrid;
