
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { User, Eye, MessageCircle, Calendar, Heart, Link, Pen, Camera, Image } from 'lucide-react';
import { useNotesAndMedia } from '@/hooks/useNotesAndMedia';

interface Contact {
  id: string;
  name: string;
  profession: string;
  image?: string;
  mission?: string;
  eventTitle?: string;
  link?: string;
}

interface ContactCardProps {
  contact: Contact;
  showMissions: boolean;
  isFavorite: boolean;
  onViewProfile: (contact: Contact) => void;
  onDirectMessage: (contact: Contact) => void;
  onMeetupRequest: (contact: Contact) => void;
  onRemoveFromContacts: (contact: Contact) => void;
  onNoteToSelf: (contact: Contact) => void;
  onCameraCapture: (contact: Contact) => void;
}

const ContactCard = ({
  contact,
  showMissions,
  isFavorite,
  onViewProfile,
  onDirectMessage,
  onMeetupRequest,
  onRemoveFromContacts,
  onNoteToSelf,
  onCameraCapture
}: ContactCardProps) => {
  const { hasNotes, hasMedia } = useNotesAndMedia();

  const handleLinkClick = () => {
    if (contact.link) {
      window.open(contact.link, '_blank', 'noopener,noreferrer');
    }
  };

  // Get real data from persistent storage
  const contactHasNotes = hasNotes(contact.id);
  const contactHasPhotos = hasMedia(contact.id);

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
          <h3 className="text-foreground font-medium truncate text-base">{contact.name}</h3>
          <p className="text-muted-foreground text-sm truncate">{contact.profession}</p>
          {contact.eventTitle && (
            <p className="text-purple-400 text-xs truncate">{contact.eventTitle}</p>
          )}
        </div>
      </div>

      {contact.eventTitle && (
        <>
          <div className="flex gap-4 justify-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onRemoveFromContacts(contact)}
              className={`${isFavorite ? 'text-purple-400 hover:text-purple-300 hover:bg-purple-800/30' : 'text-gray-400 hover:text-purple-400 hover:bg-purple-800/30'} border border-purple-400 p-3`}
              title={isFavorite ? "Remove from contacts" : "Add to contacts"}
            >
              <Heart
                size={40}
                fill={isFavorite ? 'currentColor' : 'none'}
                className={isFavorite ? 'text-purple-500' : ''}
              />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDirectMessage(contact)}
              className="text-gray-400 hover:text-blue-400 hover:bg-gray-800/30 border border-purple-400 p-3 font-bold"
              title="Send direct message"
            >
              <MessageCircle size={40} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onMeetupRequest(contact)}
              className="text-gray-400 hover:text-green-400 hover:bg-gray-800/30 border border-purple-400 p-3 font-bold"
              title="Request meetup"
            >
              <Calendar size={40} />
            </Button>
            {contact.link && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLinkClick}
                className="text-gray-400 hover:text-orange-400 hover:bg-gray-800/30 border border-purple-400 p-3"
                title="Visit personal link"
              >
                <Link size={40} />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onViewProfile(contact)}
              className="text-gray-400 hover:text-gray-200 hover:bg-gray-800/30 border border-purple-400 p-3"
              title="View profile"
            >
              <Eye size={40} />
            </Button>
          </div>

          <div className="flex items-center justify-center mt-2 gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNoteToSelf(contact)}
              className="text-gray-400 hover:text-yellow-400 hover:bg-gray-800/30 border border-purple-400 p-2 flex items-center gap-2"
              title="Note to self"
            >
              <Pen size={16} />
              <span className="text-sm">Note to self</span>
            </Button>

            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onCameraCapture(contact)}
                className="text-gray-400 hover:text-blue-400 hover:bg-gray-800/30 border border-purple-400 p-2 flex items-center gap-2"
                title="Take photo/video"
              >
                <Camera size={16} />
                <span className="text-sm">Photo</span>
              </Button>

              {/* Visual indicators positioned next to the Photo button */}
              <div className="flex gap-1 ml-1">
                {contactHasNotes && (
                  <div className="text-yellow-400 animate-pulse" title="Has notes">
                    <Pen size={12} />
                  </div>
                )}
                {contactHasPhotos && (
                  <div className="text-blue-400" title="Has photos/videos">
                    <Image size={12} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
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
