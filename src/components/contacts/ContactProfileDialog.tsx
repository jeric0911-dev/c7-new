
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User } from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  profession: string;
  image?: string;
  mission?: string;
  eventTitle?: string;
}

interface ContactProfileDialogProps {
  isOpen: boolean;
  onClose: () => void;
  contact: Contact | null;
}

const ContactProfileDialog = ({ isOpen, onClose, contact }: ContactProfileDialogProps) => {
  if (!contact) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-border backdrop-blur-sm max-w-md">
        <DialogHeader>
          <DialogTitle className="text-card-foreground text-center">Profile</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          {/* Profile Image */}
          <div className="flex justify-center">
            <Avatar className="w-24 h-24">
              <AvatarImage src={contact.image} alt={contact.name} />
              <AvatarFallback className="bg-muted text-muted-foreground">
                <User size={32} />
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Name */}
          <div className="text-center">
            <h2 className="text-xl font-bold text-foreground">{contact.name}</h2>
          </div>

          {/* Profession/Skills */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">Profession or Skills</h3>
            <p className="text-foreground">{contact.profession}</p>
          </div>

          {/* Mission Statement */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">Mission Statement</h3>
            <p className="text-foreground text-sm leading-relaxed">
              {contact.mission || 'No mission statement provided.'}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContactProfileDialog;
