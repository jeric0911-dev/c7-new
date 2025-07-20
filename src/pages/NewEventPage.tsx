import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Newspaper, MessageSquare, MoreHorizontal, MapPin, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import FooterNavigation from '@/components/FooterNavigation';
import EventAdminContact from '@/components/event/EventAdminContact';
import EventActionButtons from '@/components/event/EventActionButtons';
import EventProfileCard from '@/components/event/EventProfileCard';
import FloatingQRButton from '@/components/FloatingQRButton';
import { useCurrentUserProfile } from '@/hooks/useCurrentUserProfile';
import { useAllProfiles } from '@/hooks/useAllProfiles';
import { useFavoriteContacts } from '@/hooks/useFavoriteContacts';

const NewEventPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const eventId = searchParams.get('id');

  const { favoriteContacts, toggleFavorite, isFavorite } = useFavoriteContacts();
  const [activeButton, setActiveButton] = useState<'crowd' | 'ai-match'>('crowd');
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [eventData, setEventData] = useState<any>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);

  // Fetch current user's profile
  const { profile: currentUserProfile, isLoading: isLoadingCurrentProfile } = useCurrentUserProfile();

  // Fetch all other user profiles
  const { profiles: otherProfiles, isLoading: isLoadingOtherProfiles } = useAllProfiles();

  useEffect(() => {
    if (eventId) {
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

      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setIsHeaderVisible(true);
      } else if (currentScrollY > 200 && currentScrollY > lastScrollY) {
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

  const handleNewsClick = () => {
    navigate('/news');
  };

  const handleDirectMessage = () => {
    setIsMenuOpen(false);
    navigate('/direct-message', {
      state: {
        contact: {
          id: 'admin',
          name: 'Event Admin',
          profession: 'Event Administrator',
          image: '/placeholder.svg',
          mission: 'Event administration and support for DEMOLICIOUS'
        }
      }
    });
  };

  const handleMapsClick = () => {
    const address = "2130 SW 5th Ave, Portland, OR";
    const encodedAddress = encodeURIComponent(address);
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}&travelmode=driving`;
    window.open(mapsUrl, '_blank');
  };

  const isCurrentUserAdmin = true;

  const transformedCurrentUserProfile = currentUserProfile ? {
    id: currentUserProfile.id,
    name: currentUserProfile.name || 'Your Profile',
    profession: currentUserProfile.profession || 'Professional',
    mission: currentUserProfile.mission || 'Share your mission with the community.',
    image: currentUserProfile.photo || '/placeholder.svg'
  } : null;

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

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = allProfiles.filter(profile =>
        profile.name.toLowerCase().includes(query.toLowerCase()) ||
        profile.profession.toLowerCase().includes(query.toLowerCase()) ||
        profile.mission.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleProfileClick = (profileId: string) => {
    navigate(`/profile/${profileId}`);
    setIsSearchOpen(false);
  };

  const eventTitle = eventData?.name || "DEMOLICIOUS";
  const eventLocation = eventData?.location || "Portland, OR";
  const eventHeaderImage = eventData?.headerImage || "/lovable-uploads/85a194e8-78e1-4225-a7c4-53a08ba977c7.png";

  const isLoading = isLoadingCurrentProfile || isLoadingOtherProfiles;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-16 sm:pb-20">
      {/* Optimized Header - Mobile First */}
      <div className={`transition-transform duration-300 ${isHeaderVisible ? 'translate-y-0' : '-translate-y-full'}`}>
        {/* Hero Image */}
        <div className="relative h-48 sm:h-56 md:h-64 w-full overflow-hidden">
          <img 
            src="/lovable-uploads/Demolicious banner_.png" 
            alt="DEMOLICIOUS Event Banner" 
            className="w-full h-full object-cover object-center" 
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Event Content */}
        <div className="px-4 sm:px-6 py-4 sm:py-6 bg-zinc-950">
          {/* Event Title - Simplified */}
          <div className="mb-4 sm:mb-6">
            <h1 className="text-xl sm:text-2xl font-medium text-white text-center">DEMOLICIOUS</h1>
          </div>

          {/* Action Buttons - All on same line - Mobile Optimized */}
          <div className="flex justify-center items-center gap-2 sm:gap-3 mb-4">
            {/* Maps Button */}
            <Button 
              variant="outline" 
              onClick={handleMapsClick} 
              className="bg-transparent border-blue-400 text-white hover:bg-blue-950/20 rounded-full px-3 sm:px-4 py-2 flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm"
            >
              <MapPin size={12} className="sm:size-4" />
              <span className="hidden sm:inline">Maps</span>
            </Button>

            {/* Search Button */}
            <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
              <DialogTrigger asChild>
                <Button 
                  variant="outline" 
                  className="bg-transparent border-green-400 text-white hover:bg-green-950/20 rounded-full px-3 sm:px-4 py-2 flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm"
                >
                  <Search size={12} className="sm:size-4" />
                  <span className="hidden sm:inline">Search</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-zinc-900 border-gray-700 text-white max-w-sm sm:max-w-md mx-4">
                <DialogHeader>
                  <DialogTitle className="text-white">Search the Crowd</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="search" className="text-gray-300">Search by name, profession, or skills</Label>
                    <Input
                      id="search"
                      placeholder="e.g., Sarah, Developer, React..."
                      value={searchQuery}
                      onChange={(e) => handleSearch(e.target.value)}
                      className="bg-zinc-800 border-gray-600 text-white placeholder-gray-400"
                    />
                  </div>

                  {searchQuery && (
                    <div className="space-y-2">
                      <h3 className="text-sm font-medium text-gray-300">Results ({searchResults.length})</h3>
                      {searchResults.length > 0 ? (
                        <div className="space-y-2 max-h-60 overflow-y-auto">
                          {searchResults.map((person) => (
                            <div
                              key={person.id}
                              onClick={() => handleProfileClick(person.id)}
                              className="flex items-center gap-3 p-3 bg-zinc-800 rounded-lg cursor-pointer hover:bg-zinc-700 transition-colors"
                            >
                              <Avatar className="w-10 h-10">
                                <AvatarImage src={person.image} />
                                <AvatarFallback className="bg-purple-600 text-white">
                                  {person.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="text-white font-medium">{person.name}</div>
                                <div className="text-gray-400 text-sm">{person.profession}</div>
                                <div className="text-gray-500 text-xs">
                                  {person.mission.length > 40 ? `${person.mission.substring(0, 40)}...` : person.mission}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-gray-400 text-sm text-center py-4">
                          No results found for "{searchQuery}"
                        </div>
                      )}
                    </div>
                  )}

                  {!searchQuery && (
                    <div className="text-gray-400 text-sm text-center py-4">
                      Start typing to search for people
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>

            {/* News Button */}
            <Button 
              variant="outline" 
              onClick={handleNewsClick} 
              className="bg-transparent border-purple-400 text-white hover:bg-purple-950/20 rounded-full px-3 sm:px-4 py-2 flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm"
            >
              <Newspaper size={12} className="sm:size-4" />
              <span className="hidden sm:inline">News</span>
            </Button>

            {/* Admin Menu */}
            <Popover open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2">
                  <MoreHorizontal size={18} />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-64 bg-zinc-900 border-gray-700 p-4" align="end">
                <div className="space-y-4">
                  <div className="text-white font-medium text-sm mb-3">Event Admin</div>
                  <div className="flex items-center gap-3 p-3 bg-zinc-800 rounded-lg">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-muted text-muted-foreground">
                        A
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="text-white font-medium">Admin</div>
                      <div className="text-gray-400 text-sm">Event Creator</div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2" onClick={handleDirectMessage}>
                      <MessageSquare size={18} />
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>

      {/* Sticky Action Buttons */}
      <div className={`sticky top-0 z-50 bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 transition-all duration-300 ${!isHeaderVisible ? 'shadow-lg' : ''}`}>
        <EventActionButtons
          activeButton={activeButton}
          onCrowdClick={handleCrowdClick}
          onAiMatchClick={handleAiMatchClick}
        />
      </div>

      {/* Event Info Banner */}
      {eventId && (
        <div className="px-4 sm:px-6 mb-4">
          <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div>
                <p className="text-sm text-purple-300">Event ID: {eventId}</p>
                {eventData?.eventUrl && (
                  <p className="text-xs text-gray-400 mt-1 break-all">
                    Event Link: {eventData.eventUrl}
                  </p>
                )}
              </div>
              {eventData?.qrCodeUrl && (
                <button
                  onClick={() => navigate(`/event/qr-code?eventId=${eventId}`)}
                  className="text-purple-300 hover:text-purple-200 text-sm underline whitespace-nowrap"
                >
                  View QR Code
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="px-4 sm:px-6 mb-4">
          <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-4">
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-400 mr-3"></div>
              <p className="text-purple-300">Loading profiles...</p>
            </div>
          </div>
        </div>
      )}

      {/* Empty state when no profiles */}
      {!isLoading && allProfiles.length === 0 && (
        <div className="px-4 sm:px-6 mb-4">
          <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-4">
            <div className="text-center">
              <p className="text-purple-300">No profiles found</p>
              <p className="text-gray-400 text-sm mt-1">Be the first to create a profile!</p>
            </div>
          </div>
        </div>
      )}

      {/* Profile Cards - Mobile Optimized */}
      <div className="space-y-3 sm:space-y-4 px-4 sm:px-6">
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
        <div className="absolute top-1/4 left-1/4 w-32 sm:w-64 h-32 sm:h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-32 sm:w-64 h-32 sm:h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default NewEventPage;