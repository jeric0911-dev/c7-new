
import { useState } from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User } from 'lucide-react';
import ProfilePictureModal from '@/components/ProfilePictureModal';

interface ContactHeaderProps {
  contact: {
    id: string;
    name: string;
    profession: string;
    image: string;
    mission: string;
  };
}

const ContactHeader = ({ contact }: ContactHeaderProps) => {
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  return (
    <>
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center gap-3 sm:gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Avatar 
              className="w-20 h-20 sm:w-24 sm:h-24 cursor-pointer" 
              onClick={() => setIsProfileModalOpen(true)}
            >
              <AvatarImage src={contact.image} alt={contact.name} />
              <AvatarFallback className="bg-muted text-muted-foreground">
                <User size={40} />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Meetup Request to {contact.name}
              </h1>
              <p className="text-gray-400 text-sm">{contact.profession}</p>
              <p className="text-white text-xs mt-1 leading-relaxed break-words">
                {contact.mission}
              </p>
            </div>
          </div>
        </div>
      </div>

      <ProfilePictureModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        imageSrc={contact.image}
        name={contact.name}
      />
    </>
  );
};

export default ContactHeader;
