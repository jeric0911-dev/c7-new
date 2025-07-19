
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate, useSearchParams } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';
import EventHeader from '@/components/event/EventHeader';
import EventAdminContact from '@/components/event/EventAdminContact';
import EventActionButtons from '@/components/event/EventActionButtons';
import EventProfileCard from '@/components/event/EventProfileCard';
import FloatingQRButton from '@/components/FloatingQRButton';
import { useCurrentUserProfile } from '@/hooks/useCurrentUserProfile';
import { useAllProfiles } from '@/hooks/useAllProfiles';
import { useFavoriteContacts } from '@/hooks/useFavoriteContacts';

const EventPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const eventId = searchParams.get('id');

  const { favoriteContacts, toggleFavorite, isFavorite } = useFavoriteContacts();
  const [activeButton, setActiveButton] = useState<'crowd' | 'ai-match'>('crowd');
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [eventData, setEventData] = useState<any>(null);

  // Fetch current user's profile
  const { profile: currentUserProfile, isLoading: isLoadingCurrentProfile } = useCurrentUserProfile();

  // Fetch all other user profiles
  const { profiles: otherProfiles, isLoading: isLoadingOtherProfiles } = useAllProfiles();

  useEffect(() => {
    if (eventId) {
      // Load event data from localStorage (in real app this would be from database)
      const storedData = localStorage.getItem(`event-${eventId}`);
      if (storedData) {
        const data = JSON.parse(storedData);
        setEventData(data);
      }
    }
  }, [eventId]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show header when scrolling up or at the top
      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setIsHeaderVisible(true);
      } else if (currentScrollY > 200 && currentScrollY > lastScrollY) {
        // Hide header when scrolling down past 200px
        setIsHeaderVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleToggleFavorite = (profileId: string, profileName: string) => {
    toggleFavorite(profileId, profileName);
  };

  const handleCrowdClick = () => {
    setActiveButton('crowd');
  };

  const handleAiMatchClick = () => {
    setActiveButton('ai-match');
    navigate('/ai-matches');
  };

  // Check if current user is admin (this would normally come from authentication)
  const isCurrentUserAdmin = true; // This should be determined by actual auth state

  // Transform current user profile to match the expected Profile interface
  const transformedCurrentUserProfile = currentUserProfile ? {
    id: currentUserProfile.id,
    name: currentUserProfile.name || 'Your Profile',
    profession: currentUserProfile.profession || 'Professional',
    mission: currentUserProfile.mission || 'Share your mission with the community.',
    image: currentUserProfile.photo || '/placeholder.svg'
  } : null;

  // Combine all profiles
  const allProfiles = [
    ...(transformedCurrentUserProfile ? [transformedCurrentUserProfile] : []),
    ...otherProfiles.map(profile => ({
      id: profile.id,
      name: profile.name || 'Anonymous User',
      profession: profile.profession || 'Professional',
      mission: profile.mission || 'No mission shared yet.',
      image: profile.photo || '/placeholder.svg'
    }))
  ];

  // Use event data if available, otherwise fall back to defaults
  const eventTitle = eventData?.name || "DEMOLICIOUS";
  const eventLocation = eventData?.location || "Portland, OR";
  const eventHeaderImage = eventData?.headerImage || "/lovable-uploads/d7584e21-2226-4ae7-a7fc-50e40e09022d.png";

  const isLoading = isLoadingCurrentProfile || isLoadingOtherProfiles;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header - slides up/down based on scroll */}
      <div className={`transition-transform duration-300 ${isHeaderVisible ? 'translate-y-0' : '-translate-y-full'}`}>
        <EventHeader
          title={eventTitle}
          location={eventLocation}
          headerImage={eventHeaderImage}
          profiles={allProfiles}
        />
        <EventAdminContact />
      </div>

      {/* Sticky Action Buttons */}
      <div className={`sticky top-0 z-50 bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 transition-all duration-300 ${!isHeaderVisible ? 'shadow-lg' : ''}`}>
        <EventActionButtons
          activeButton={activeButton}
          onCrowdClick={handleCrowdClick}
          onAiMatchClick={handleAiMatchClick}
        />
      </div>

      {/* Profile Cards */}
      <div className="space-y-4 px-6">
        {allProfiles.map((profile) => (
          <EventProfileCard
            key={profile.id}
            profile={profile}
            isFavorite={isFavorite(profile.id)}
            onToggleFavorite={handleToggleFavorite}
            isAdmin={isCurrentUserAdmin}
          />
        ))}
      </div>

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

export default EventPage;
