
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { User, Link, Share2 } from 'lucide-react';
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

interface ContactProfileDialogProps {
  isOpen: boolean;
  onClose: () => void;
  contact: Contact | null;
}

const ContactProfileDialog = ({ isOpen, onClose, contact }: ContactProfileDialogProps) => {
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [shareRecipient, setShareRecipient] = useState('');
  const { toast } = useToast();

  if (!contact) return null;

  const handleLinkClick = () => {
    if (contact.link) {
      window.open(contact.link, '_blank', 'noopener,noreferrer');
    }
  };

  const handleShareContact = () => {
    setShowShareDialog(true);
  };

  const handleConfirmShare = () => {
    if (!shareRecipient.trim()) {
      toast({
        title: "Enter Recipient",
        description: "Please enter the name of the person you want to share this contact with.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Contact Shared",
      description: `${contact.name}'s contact information has been shared with ${shareRecipient}.`
    });
    
    console.log('Sharing contact:', contact.name, 'with:', shareRecipient);
    setShowShareDialog(false);
    setShareRecipient('');
  };

  // Generate user's profile QR code URL
  const userProfileUrl = `${window.location.origin}/profile/${contact.id}`;
  const userQRCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(userProfileUrl)}`;

  if (showShareDialog) {
    return (
      <Dialog open={isOpen} onOpenChange={() => {
        setShowShareDialog(false);
        setShareRecipient('');
        onClose();
      }}>
        <DialogContent className="bg-gray-900 border-gray-700 backdrop-blur-sm max-w-md text-white">
          <DialogHeader>
            <DialogTitle className="text-white text-center">Share Contact</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-gray-300 text-center">
              Enter the name of the person you want to share {contact.name}'s contact information with:
            </p>
            <Input
              value={shareRecipient}
              onChange={(e) => setShareRecipient(e.target.value)}
              placeholder="Enter recipient's name..."
              className="bg-gray-800 border-gray-600 text-white"
            />
            <div className="flex gap-2">
              <Button
                onClick={handleConfirmShare}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                Share
              </Button>
              <Button
                onClick={() => {
                  setShowShareDialog(false);
                  setShareRecipient('');
                }}
                variant="outline"
                className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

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

          {/* Name and Action Icons */}
          <div className="text-center">
            <h2 className="text-xl font-bold text-white mb-3">{contact.name}</h2>
            <div className="flex items-center justify-center gap-3">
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
              <Button
                variant="ghost"
                size="sm"
                onClick={handleShareContact}
                className="p-1 h-8 w-8 text-blue-400 hover:text-blue-300 hover:bg-blue-800/30"
                title="Share contact"
              >
                <Share2 size={16} />
              </Button>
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

          {/* User's QR Code Section */}
          <div className="border-t border-gray-700 pt-6">
            <h3 className="text-lg font-medium text-white mb-4 text-center">Contact QR Code</h3>
            <div className="flex justify-center mb-4">
              <div className="bg-white p-4 rounded-lg">
                <img 
                  src={userQRCodeUrl} 
                  alt={`${contact.name} QR Code`} 
                  className="w-32 h-32"
                />
              </div>
            </div>
            <p className="text-sm text-gray-400 text-center">
              Scan to add {contact.name} to your contacts
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContactProfileDialog;
