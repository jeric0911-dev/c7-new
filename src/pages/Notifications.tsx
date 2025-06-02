
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import FooterNavigation from '@/components/FooterNavigation';
import ProfilePictureModal from '@/components/ProfilePictureModal';
import NotificationHeader from '@/components/notifications/NotificationHeader';
import NotificationTabs from '@/components/notifications/NotificationTabs';
import NotificationsList from '@/components/notifications/NotificationsList';
import { Notification } from '@/types/notification';

const Notifications = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<string>('all');
  const [expandedMissions, setExpandedMissions] = useState<string[]>([]);
  const [declinedMeetups, setDeclinedMeetups] = useState<string[]>([]);
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);
  const [profileModalState, setProfileModalState] = useState<{
    isOpen: boolean;
    imageSrc?: string;
    name: string;
  }>({
    isOpen: false,
    name: ''
  });

  // Mock notification data
  const notifications: Notification[] = [
    {
      id: '1',
      type: 'meetup',
      name: 'Sarah Chen',
      profession: 'Software Developer',
      mission: 'Passionate about creating innovative solutions that bridge the gap between technology and human needs. I believe in building software that makes a meaningful impact on people\'s lives and helps solve real-world problems.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
      timestamp: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
      isRead: false
    },
    {
      id: '2',
      type: 'message',
      name: 'Alex Rodriguez',
      profession: 'Product Designer',
      mission: 'Dedicated to crafting user experiences that are both beautiful and functional. I focus on understanding user needs and translating them into intuitive design solutions that drive engagement.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      isRead: false,
      hasAudio: true,
      audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav'
    },
    {
      id: '3',
      type: 'ai-match',
      name: 'Maria Garcia',
      profession: 'Data Scientist',
      mission: 'Leveraging data to uncover insights that drive business decisions and create value. I specialize in machine learning algorithms and statistical analysis to solve complex problems.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      isRead: true
    },
    {
      id: '4',
      type: 'meetup',
      name: 'David Kim',
      profession: 'Marketing Manager',
      mission: 'Building brand stories that resonate with audiences and drive meaningful connections. I believe in the power of authentic communication to create lasting relationships between brands and customers.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      isRead: true
    },
    {
      id: '5',
      type: 'event-news',
      name: 'Tech Conference 2024',
      profession: 'Event Organizer',
      mission: 'Join us for the biggest tech conference of the year! Network with industry leaders, attend cutting-edge workshops, and discover the latest innovations in technology.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=150&h=150&fit=crop&crop=face',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      isRead: false
    },
    {
      id: '6',
      type: 'event-news',
      name: 'Design Workshop',
      profession: 'Workshop Host',
      mission: 'Learn the fundamentals of modern UI/UX design in this hands-on workshop. Perfect for beginners and intermediate designers looking to enhance their skills.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop&crop=face',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
      isRead: true,
      hasAudio: true,
      audioUrl: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav'
    }
  ];

  const handleNotificationTap = (notificationId: string) => {
    setSelectedNotifications(prev => 
      prev.includes(notificationId) 
        ? prev.filter(id => id !== notificationId)
        : [...prev, notificationId]
    );
  };

  const handleProfileClick = (imageSrc: string, name: string) => {
    setProfileModalState({
      isOpen: true,
      imageSrc,
      name
    });
  };

  const handlePlayAudio = (notificationId: string, audioUrl?: string) => {
    if (!audioUrl) return;
    
    console.log('Playing audio for notification:', notificationId);
    setPlayingAudio(notificationId);
    
    // Create audio element and play
    const audio = new Audio(audioUrl);
    audio.play().catch(error => {
      console.error('Error playing audio:', error);
      toast({
        title: "Audio Error",
        description: "Could not play the audio message",
        variant: "destructive"
      });
    });
    
    audio.onended = () => {
      setPlayingAudio(null);
    };
    
    audio.onerror = () => {
      setPlayingAudio(null);
      toast({
        title: "Audio Error",
        description: "Could not play the audio message",
        variant: "destructive"
      });
    };
  };

  const handleAcceptMeetup = (notificationId: string, name: string) => {
    console.log('Accepting meetup request from:', name);
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
      navigate('/meetup-confirmation', { 
        state: { 
          notification: notification 
        }
      });
    }
  };

  const handleDeclineMeetup = (notificationId: string, name: string) => {
    console.log('Declining meetup request from:', name);
    setDeclinedMeetups(prev => [...prev, notificationId]);
    toast({
      title: "Meetup Declined",
      description: `You declined the meetup request from ${name}`,
    });
  };

  const toggleMissionExpansion = (notificationId: string) => {
    setExpandedMissions(prev => 
      prev.includes(notificationId)
        ? prev.filter(id => id !== notificationId)
        : [...prev, notificationId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-20">
      {/* Header */}
      <NotificationHeader />

      {/* Filter Tabs */}
      <NotificationTabs 
        activeTab={activeTab}
        onTabChange={setActiveTab}
        notifications={notifications}
      />

      {/* Main Content */}
      <NotificationsList
        activeTab={activeTab}
        notifications={notifications}
        selectedNotifications={selectedNotifications}
        expandedMissions={expandedMissions}
        declinedMeetups={declinedMeetups}
        playingAudio={playingAudio}
        onNotificationTap={handleNotificationTap}
        onProfileClick={handleProfileClick}
        onToggleExpansion={toggleMissionExpansion}
        onPlayAudio={handlePlayAudio}
        onAcceptMeetup={handleAcceptMeetup}
        onDeclineMeetup={handleDeclineMeetup}
      />

      {/* Profile Picture Modal */}
      <ProfilePictureModal
        isOpen={profileModalState.isOpen}
        onClose={() => setProfileModalState({ isOpen: false, name: '' })}
        imageSrc={profileModalState.imageSrc}
        name={profileModalState.name}
      />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <FooterNavigation />
    </div>
  );
};

export default Notifications;
