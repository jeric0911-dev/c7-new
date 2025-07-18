
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User } from 'lucide-react';

interface ProfilePictureModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc?: string;
  name: string;
}

const ProfilePictureModal = ({ isOpen, onClose, imageSrc, name }: ProfilePictureModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-transparent border-none shadow-none max-w-md">
        <div className="flex items-center justify-center">
          <Avatar className="w-[80vw] h-[80vw] max-w-80 max-h-80 cursor-pointer" onClick={onClose}>
            <AvatarImage src={imageSrc} alt={name} className="object-cover" />
            <AvatarFallback className="bg-muted text-muted-foreground">
              <User size={120} />
            </AvatarFallback>
          </Avatar>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProfilePictureModal;
