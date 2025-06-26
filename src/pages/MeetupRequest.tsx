
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import FooterNavigation from '@/components/FooterNavigation';
import ContactHeader from '@/components/meetup/ContactHeader';
import QuickMeetupButton from '@/components/meetup/QuickMeetupButton';
import PresetMessages from '@/components/meetup/PresetMessages';
import MeetupDetailsForm from '@/components/meetup/MeetupDetailsForm';
import CustomMessageForm from '@/components/meetup/CustomMessageForm';

const MeetupRequest = () => {
  const location = useLocation();
  const { toast } = useToast();
  const [customMessage, setCustomMessage] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [saveCustomMessage, setSaveCustomMessage] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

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
      setCustomMessage(savedMessage);
      console.log('Loading saved custom message:', savedMessage);
    }
  };

  const handleCustomMessage = () => {
    // Save the custom message if checkbox is checked
    if (saveCustomMessage && customMessage.trim()) {
      setSavedMessage(customMessage);
      console.log('Saved custom message:', customMessage);
      toast({
        title: "Message Saved",
        description: "Your custom message has been saved for quick access.",
      });
    }
    
    console.log('Sending meetup request to:', contact.name);
    setCustomMessage('');
    setSelectedDate(undefined);
    setSelectedTime('');
    setSelectedLocation('');
    setSaveCustomMessage(false);
    // TODO: Implement meetup request functionality
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header */}
      <ContactHeader contact={contact} />

      {/* Quick Meetup Button */}
      <QuickMeetupButton contactName={contact.name} />

      {/* Main Content */}
      <div className="px-4 sm:px-6 pb-6 space-y-6">
        {/* Meetup Details */}
        <MeetupDetailsForm
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          selectedLocation={selectedLocation}
          onDateChange={setSelectedDate}
          onTimeChange={setSelectedTime}
          onLocationChange={setSelectedLocation}
        />

        {/* Preset Messages */}
        <PresetMessages
          onPresetMessage={handlePresetMessage}
          onQuickMessage={handleQuickMessage}
          savedMessage={savedMessage}
        />

        {/* Custom Message */}
        <CustomMessageForm
          customMessage={customMessage}
          setCustomMessage={setCustomMessage}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          selectedLocation={selectedLocation}
          saveCustomMessage={saveCustomMessage}
          setSaveCustomMessage={setSaveCustomMessage}
          onSendMessage={handleCustomMessage}
          contactName={contact.name}
        />
      </div>

      {/* Footer Navigation */}
      <FooterNavigation />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default MeetupRequest;
