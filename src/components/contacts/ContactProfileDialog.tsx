
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { User, Link } from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  profession: string;
  image?: string;
  mission?: string;
  eventTitle?: string;
  link?: string;
}

interface ContactProfileDialogProps {
  isOpen: boolean;
  onClose: () => void;
  contact: Contact | null;
}

const ContactProfileDialog = ({ isOpen, onClose, contact }: ContactProfileDialogProps) => {
  if (!contact) return null;

  const handleLinkClick = () => {
    if (contact.link) {
      window.open(contact.link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gray-900 border-gray-700 backdrop-blur-sm max-w-md text-white">
        <DialogHeader>
          <DialogTitle className="text-white text-center">Profile</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          {/* Profile Image - Made 2x larger */}
          <div className="flex justify-center">
            <Avatar className="w-48 h-48">
              <AvatarImage src={contact.image} alt={contact.name} />
              <AvatarFallback className="bg-gray-700 text-gray-300">
                <User size={64} />
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Name and Link Icon */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <h2 className="text-xl font-bold text-white">{contact.name}</h2>
              {contact.link && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLinkClick}
                  className="p-1 h-8 w-8 text-purple-400 hover:text-purple-300 hover:bg-purple-800/30"
                  title="Visit personal link"
                >
                  <Link size={16} />
                </Button>
              )}
            </div>
          </div>

          {/* Profession/Skills */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-400">Profession or Skills</h3>
            <p className="text-white">{contact.profession}</p>
          </div>

          {/* Mission Statement */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-400">Mission Statement</h3>
            <p className="text-white text-sm leading-relaxed">
              {contact.mission || 'No mission statement provided.'}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContactProfileDialog;
