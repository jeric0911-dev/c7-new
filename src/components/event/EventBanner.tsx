
import { Newspaper, MessageSquare, MoreHorizontal, MapPin, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAdminProfile } from '@/hooks/useAdminProfile';
import { useAdminAuth } from '@/contexts/AdminAuthContext';

interface Profile {
  id: string;
  name: string;
  profession: string;
  mission: string;
  image: string;
}

interface EventBannerProps {
  title?: string;
  subtitle?: string;
  profiles: Profile[];
  isMobile?: boolean;
}

const EventBanner = ({ 
  title = "DEMOLICIOUS", 
  subtitle = "Portland's Monthly Pitch Event",
  profiles,
  isMobile = false 
}: EventBannerProps) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Profile[]>([]);
  const { data: adminProfile, isLoading: isAdminLoading } = useAdminProfile();
  const { user, isEventAdmin, isMasterAdmin } = useAdminAuth();

  const getAdminImage = () => {
    if (adminProfile?.profile_image_url) {
      return adminProfile.profile_image_url;
    }
    return '/lovable-uploads/40411868-a364-4de9-96ec-92e6728bb7a4.png';
  };

  const getAdminName = () => {
    if (adminProfile?.display_name) {
      return adminProfile.display_name;
    }
    return 'Event Admin';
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
          name: getAdminName(),
          profession: 'Event Administrator',
          image: getAdminImage(),
          mission: ''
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

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = profiles.filter(profile =>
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

  const handleAccessAdminDashboard = () => {
    setIsMenuOpen(false);
    
    if (user && (isEventAdmin || isMasterAdmin)) {
      // User is already authenticated as admin, navigate directly to dashboard
      if (isMasterAdmin) {
        navigate('/admin/master-dashboard');
      } else {
        navigate('/admin/event-dashboard');
      }
    } else {
      // User needs to log in, go to admin login
      navigate('/admin/login');
    }
  };

  return (
    <>
      {/* Hero Image */}
      <div className="relative h-48 sm:h-56 md:h-64 w-full overflow-hidden">
        <img 
          src="/lovable-uploads/fc1b2c0c-b708-404f-844c-d1de805f6637.png" 
          alt="DEMOLICIOUS Event Banner" 
          className="w-full h-full object-cover object-center" 
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Event Content */}
      <div className="px-4 sm:px-6 py-4 sm:py-6 bg-zinc-950">
        {/* Event Title */}
        <div className="mb-4 sm:mb-6">
          <h1 className="text-xl sm:text-2xl font-medium text-white text-center">{title}</h1>
          {subtitle && !isMobile && (
            <p className="text-gray-400 text-sm text-center mt-2">{subtitle}</p>
          )}
        </div>

        {/* Action Buttons - Mobile Optimized */}
        <div className="flex justify-center items-center gap-2 sm:gap-3 mb-4">
          {/* Maps Button */}
          <Button 
            variant="outline" 
            onClick={handleMapsClick} 
            className="bg-transparent border-blue-400 text-white hover:bg-blue-950/20 rounded-full px-3 sm:px-4 py-2 flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm"
          >
            <MapPin size={12} className="sm:size-4" />
            <span className={isMobile ? "hidden sm:inline" : ""}>Maps</span>
          </Button>

          {/* Search Button */}
          <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                className="bg-transparent border-green-400 text-white hover:bg-green-950/20 rounded-full px-3 sm:px-4 py-2 flex items-center justify-center gap-1 sm:gap-2 text-xs sm:text-sm"
              >
                <Search size={12} className="sm:size-4" />
                <span className={isMobile ? "hidden sm:inline" : ""}>Search</span>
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
            <span className={isMobile ? "hidden sm:inline" : ""}>News</span>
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
                    <AvatarImage src={getAdminImage()} />
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      {isAdminLoading ? 'L' : getAdminName().charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="text-white font-medium">{getAdminName()}</div>
                    <div className="text-gray-400 text-sm">Event Creator</div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2" onClick={handleDirectMessage}>
                    <MessageSquare size={18} />
                  </Button>
                </div>
                <Button 
                  onClick={handleAccessAdminDashboard}
                  className="w-full mt-3 bg-purple-600 hover:bg-purple-700 text-white"
                >
                  Access Admin Dashboard
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </>
  );
};

export default EventBanner;
