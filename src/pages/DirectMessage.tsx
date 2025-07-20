
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';
import ProfilePictureModal from '@/components/ProfilePictureModal';
import PresetMessages from '@/components/meetup/PresetMessages';
import ContactInfo from '@/components/directmessage/ContactInfo';
import CustomMessageForm from '@/components/directmessage/CustomMessageForm';
import { useToast } from '@/hooks/use-toast';
import FloatingQRButton from '@/components/FloatingQRButton';

const DirectMessage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');
  const [customMessage, setCustomMessage] = useState('');

  // Get contact data from navigation state or use default
  const contactFromState = location.state?.contact;
  const contact = contactFromState || {
    id: '1',
    name: 'Sarah Chen',
    profession: 'Software Developer',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    mission: 'Passionate about creating innovative solutions that bridge the gap between technology and human needs. I believe in building software that makes a meaningful impact on people\'s lives.'
  };

  const handlePresetMessage = (message: string) => {
    console.log('Filling custom message with preset:', message);
    setCustomMessage(message);
  };

  const handleQuickMessage = () => {
    if (savedMessage) {
      console.log('Loading saved custom message:', savedMessage);
      setCustomMessage(savedMessage);
    }
  };

  const handleDeleteSavedMessage = () => {
    setSavedMessage('');
    toast({
      title: "Message Deleted",
      description: "Your saved message has been removed.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header */}
      <ContactInfo
        contact={contact}
        onProfileClick={() => setIsProfileModalOpen(true)}
      />

      {/* Main Content */}
      <div className="px-4 sm:px-6 pb-6 space-y-6">
        {/* Preset Messages */}
        <PresetMessages
          onPresetMessage={handlePresetMessage}
          onQuickMessage={handleQuickMessage}
          savedMessage={savedMessage}
          onDeleteSavedMessage={handleDeleteSavedMessage}
        />

        {/* Custom Message */}
        <CustomMessageForm
          contactName={contact.name}
          savedMessage={savedMessage}
          onSavedMessageUpdate={setSavedMessage}
          customMessage={customMessage}
          onCustomMessageUpdate={setCustomMessage}
          contactId={contact.id}
        />
      </div>

      {/* Profile Picture Modal */}
      <ProfilePictureModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        imageSrc={contact.image}
        name={contact.name}
      />

      {/* Footer Navigation */}
      <FooterNavigation />

      {/* Floating QR Scanner Button */}
      <FloatingQRButton />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default DirectMessage;
