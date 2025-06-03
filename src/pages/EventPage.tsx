import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';
import EventHeader from '@/components/event/EventHeader';
import EventAdminContact from '@/components/event/EventAdminContact';
import EventActionButtons from '@/components/event/EventActionButtons';
import EventProfileCard from '@/components/event/EventProfileCard';

const EventPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [favoriteProfiles, setFavoriteProfiles] = useState<Set<string>>(new Set());
  const [activeButton, setActiveButton] = useState<'crowd' | 'ai-match'>('crowd');
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  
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
    const newFavorites = new Set(favoriteProfiles);
    if (favoriteProfiles.has(profileId)) {
      newFavorites.delete(profileId);
      setFavoriteProfiles(newFavorites);
      toast({
        title: "Contact Removed",
        description: `${profileName} has been removed from your contacts.`
      });
    } else {
      newFavorites.add(profileId);
      setFavoriteProfiles(newFavorites);
      toast({
        title: "Contact Added",
        description: `${profileName} has been added to your contacts.`
      });
    }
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

  // Sample profile data
  const profiles = [
    {
      id: 'jane-smith',
      name: 'Jane Smith',
      profession: 'Software Engineer',
      mission: 'Building innovative tech solutions to connect people and transform communities through code.',
      image: 'https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=100&h=100&fit=crop'
    },
    {
      id: 'michael-johnson',
      name: 'Michael Johnson',
      profession: 'Creative Director',
      mission: 'Passionate about visual storytelling and creating meaningful brand experiences that inspire.',
      image: 'https://images.unsplash.com/photo-1485833077593-4278bba3f11f?w=100&h=100&fit=crop'
    },
    {
      id: 'sarah-davis',
      name: 'Sarah Davis',
      profession: 'Data Scientist',
      mission: 'Using data insights to solve complex problems and drive positive change in healthcare and beyond.',
      image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=100&h=100&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header - slides up/down based on scroll */}
      <div className={`transition-transform duration-300 ${isHeaderVisible ? 'translate-y-0' : '-translate-y-full'}`}>
        <EventHeader
          title="Startup Founders: Where are they... now?"
          location="Portland, OR"
          headerImage="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=300&fit=crop"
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
        {profiles.map((profile) => (
          <EventProfileCard
            key={profile.id}
            profile={profile}
            isFavorite={favoriteProfiles.has(profile.id)}
            onToggleFavorite={handleToggleFavorite}
            isAdmin={isCurrentUserAdmin}
          />
        ))}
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

export default EventPage;
