
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import FooterNavigation from '@/components/FooterNavigation';
import ContactHeader from '@/components/meetup/ContactHeader';
import QuickMeetupButton from '@/components/meetup/QuickMeetupButton';
import PresetMessages from '@/components/meetup/PresetMessages';
import MeetupDetailsForm from '@/components/meetup/MeetupDetailsForm';
import CustomMessageForm from '@/components/meetup/CustomMessageForm';

const MeetupRequest = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [customMessage, setCustomMessage] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [saveCustomMessage, setSaveCustomMessage] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const sendMeetupRequest = async () => {
    if (!user || !contact) return;

    setIsSubmitting(true);

    try {
      // Create meetup request data
      const meetupRequest = {
        id: `meetup_${Date.now()}`,
        sender_id: user.id,
        sender_name: user.user_metadata?.full_name || 'Anonymous User',
        sender_profession: user.user_metadata?.profession || 'Professional',
        sender_image: user.user_metadata?.photo || '/placeholder.svg',
        recipient_id: contact.id,
        recipient_name: contact.name,
        message: customMessage,
        date: selectedDate,
        time: selectedTime,
        location: selectedLocation,
        status: 'pending',
        created_at: new Date().toISOString()
      };

      // Get existing notifications from localStorage
      const existingNotifications = JSON.parse(localStorage.getItem('notifications') || '[]');

      // Create notification for the recipient
      const notification = {
        id: `notification_${Date.now()}`,
        user_id: contact.id, // This should be the recipients ID
        type: 'new_meetup_request',
        title: 'New Meetup Request',
        message: `${user.user_metadata?.full_name || 'Someone'} wants to meet up with you`,
        data: {
          sender_id: user.id,
          sender_name: user.user_metadata?.full_name || 'Anonymous User',
          sender_profession: user.user_metadata?.profession || 'Professional',
          sender_image: user.user_metadata?.photo || '/placeholder.svg',
          meetup_request_id: meetupRequest.id,
          full_message: customMessage,
          date: selectedDate,
          time: selectedTime,
          location: selectedLocation
        },
        read: false,
        created_at: new Date().toISOString()
      };

      // Add notification to localStorage
      const updatedNotifications = [...existingNotifications, notification];
      localStorage.setItem('notifications', JSON.stringify(updatedNotifications));

      // Save meetup request to localStorage (for demo purposes)
      const existingMeetupRequests = JSON.parse(localStorage.getItem('meetup_requests') || '[]');
      const updatedMeetupRequests = [...existingMeetupRequests, meetupRequest];
      localStorage.setItem('meetup_requests', JSON.stringify(updatedMeetupRequests));

      // Save the custom message if checkbox is checked
      if (saveCustomMessage && customMessage.trim()) {
        setSavedMessage(customMessage);
        console.log('Saved custom message:', customMessage);
        toast({
          title: "Message Saved",
          description: "Your custom message has been saved for quick access.",
        });
      }

      // Show success message
      toast({
        title: "Meetup Request Sent",
        description: `Your meetup request has been sent to ${contact.name}.`,
      });

      // Clear form
      setCustomMessage('');
      setSelectedDate(undefined);
      setSelectedTime('');
      setSelectedLocation('');
      setSaveCustomMessage(false);

      // Navigate back to previous page or home
      setTimeout(() => {
        navigate(-1);
      }, 1500);
    } catch (error) {
      console.error('Error sending meetup request:', error);
      toast({
        title: "Error",
        description: "Failed to send meetup request. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCustomMessage = () => {
    if (!customMessage.trim()) {
      toast({
        title: "Message Required",
        description: "Please enter a message for your meetup request.",
        variant: "destructive"
      });
      return;
    }

    sendMeetupRequest();
  };

  const handleQuickMeetup = () => {
    // Set a default quick message
    setCustomMessage("Hi! Id love to meet up with you. When would be a good time?");
    // You could also auto-fill some common details here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header */}
      <ContactHeader contact={contact} />

      {/* Quick Meetup Button */}
      <QuickMeetupButton
        contactName={contact.name}
        onQuickMeetup={handleQuickMeetup}
      />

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
