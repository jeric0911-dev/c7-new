
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { User, Eye, MessageCircle, Calendar, Heart, Play } from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  profession: string;
  image?: string;
  mission?: string;
  eventTitle?: string;
}

interface ContactCardProps {
  contact: Contact;
  showMissions: boolean;
  onViewProfile: (contact: Contact) => void;
  onDirectMessage: (contact: Contact) => void;
  onMeetupRequest: (contact: Contact) => void;
  onRemoveFromContacts: (contact: Contact) => void;
}

const ContactCard = ({
  contact,
  showMissions,
  onViewProfile,
  onDirectMessage,
  onMeetupRequest,
  onRemoveFromContacts
}: ContactCardProps) => {
  return (
    <div className="flex flex-col gap-3 p-3 bg-secondary/20 rounded-lg border border-purple-500/30 hover:bg-secondary/30 transition-colors">
      <div className="flex items-center gap-3">
        <Avatar className="w-12 h-12">
          <AvatarImage src={contact.image} alt={contact.name} />
          <AvatarFallback className="bg-muted text-muted-foreground">
            <User size={20} />
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <h3 className="text-foreground font-medium truncate">{contact.name}</h3>
          <div className="flex items-center gap-2">
            <p className="text-muted-foreground text-sm truncate">{contact.profession}</p>
            <Button
              variant="ghost"
              size="sm"
              className="p-1 h-6 w-6 text-purple-400 hover:text-purple-300 hover:bg-purple-800/30"
              title="Play video"
            >
              <Play size={12} fill="currentColor" />
            </Button>
          </div>
          {contact.eventTitle && (
            <p className="text-purple-400 text-xs truncate">{contact.eventTitle}</p>
          )}
        </div>
      </div>
      
      {contact.eventTitle && (
        <div className="flex gap-4 justify-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRemoveFromContacts(contact)}
            className="text-purple-400 hover:text-purple-300 hover:bg-purple-800/30 border border-purple-400 p-2"
            title="Remove from contacts"
          >
            <Heart 
              size={31} 
              fill="currentColor"
            />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDirectMessage(contact)}
            className="text-gray-400 hover:text-blue-400 hover:bg-gray-800/30 border border-purple-400 p-2 font-bold"
            title="Send direct message"
          >
            <MessageCircle size={31} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onMeetupRequest(contact)}
            className="text-gray-400 hover:text-green-400 hover:bg-gray-800/30 border border-purple-400 p-2 font-bold"
            title="Request meetup"
          >
            <Calendar size={31} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewProfile(contact)}
            className="text-gray-400 hover:text-gray-200 hover:bg-gray-800/30 border border-purple-400 p-2"
            title="View profile"
          >
            <Eye size={31} />
          </Button>
        </div>
      )}
      
      {showMissions && (
        <div className="mt-2 pt-2 border-t border-border/30">
          <p className="text-white text-2xl leading-relaxed">
            {contact.mission || 'No mission statement provided.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default ContactCard;
