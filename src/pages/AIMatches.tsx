
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';
import AIMatchesHeader from '@/components/ai-matches/AIMatchesHeader';
import SearchCriteriaEditor from '@/components/ai-matches/SearchCriteriaEditor';
import ProfileMatchCounter from '@/components/ai-matches/ProfileMatchCounter';
import ProfileCard from '@/components/ai-matches/ProfileCard';
import { useAllProfiles } from '@/hooks/useAllProfiles';
import { useCurrentUserProfile } from '@/hooks/useCurrentUserProfile';
import { useFavoriteContacts } from '@/hooks/useFavoriteContacts';
import FloatingQRButton from '@/components/FloatingQRButton';

const AIMatches = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { favoriteContacts, toggleFavorite, isFavorite } = useFavoriteContacts();
  const [searchCriteria, setSearchCriteria] = useState('');

  // Fetch all user profiles (excluding current user)
  const { profiles: otherProfiles, isLoading: isLoadingOtherProfiles } = useAllProfiles();
  // Fetch current user's profile
  const { profile: currentUserProfile, isLoading: isLoadingCurrentProfile } = useCurrentUserProfile();

  // Combine current user profile with other user profiles
  const allProfiles = [
    ...(currentUserProfile ? [currentUserProfile] : []),
    ...otherProfiles
  ];

  // Map UserProfile to Profile for ProfileCard
  const mappedProfiles = allProfiles.map((profile) => ({
    id: profile.id,
    name: profile.name || 'Anonymous User',
    profession: profile.profession || 'Professional',
    mission: profile.mission || 'No mission shared yet.',
    image: profile.photo || '/placeholder.svg',
  }));

  // Filter profiles based on search criteria
  const filteredProfiles = searchCriteria
    ? mappedProfiles.filter(profile => {
      const searchTerms = searchCriteria.toLowerCase().split(',').map(term => term.trim());
      const profileText = `${profile.name} ${profile.profession} ${profile.mission}`.toLowerCase();

      return searchTerms.some(term =>
        term && profileText.includes(term)
      );
    })
    : mappedProfiles;

  const handleToggleFavorite = (profileId: string) => {
    const profile = mappedProfiles.find((p) => p.id === profileId);
    if (!profile) return;
    toggleFavorite(profileId, profile.name);
  };

  const handleMessage = (profile) => {
    console.log(`Messaging ${profile.name}`);
    toast({
      title: "Message Sent",
      description: `Your message has been sent to ${profile.name}.`
    });
  };

  const handleMeetupRequest = (profile) => {
    console.log(`Meetup request sent to ${profile.name}`);
    toast({
      title: "Meetup Request Sent",
      description: `Your meetup request has been sent to ${profile.name}.`
    });
  };

  const handleSearchUpdate = (criteria: string) => {
    setSearchCriteria(criteria);
    console.log('Updated search criteria:', criteria);
  };

  const isLoading = isLoadingCurrentProfile || isLoadingOtherProfiles;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header */}
      <AIMatchesHeader />

      {/* Search Criteria Editor */}
      <SearchCriteriaEditor
        matchedProfilesCount={filteredProfiles.length}
        onSearchUpdate={handleSearchUpdate}
      />

      {/* Match Counter */}
      <ProfileMatchCounter count={filteredProfiles.length} />

      {/* Loading State */}
      {isLoading && (
        <div className="px-6 mb-4">
          <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-4">
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-400 mr-3"></div>
              <p className="text-purple-300">Loading profiles...</p>
            </div>
          </div>
        </div>
      )}

      {/* No results message */}
      {!isLoading && searchCriteria && filteredProfiles.length === 0 && (
        <div className="px-6 mb-4">
          <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg p-4">
            <div className="text-center">
              <p className="text-purple-300">No profiles match your search criteria</p>
              <p className="text-gray-400 text-sm mt-1">Try adjusting your search terms</p>
            </div>
          </div>
        </div>
      )}

      {/* Profile Grid */}
      <div className="px-6 space-y-4">
        {filteredProfiles.map(profile => (
          <ProfileCard
            key={profile.id}
            profile={profile}
            isFavorite={isFavorite(profile.id)}
            onToggleFavorite={handleToggleFavorite}
            onMessage={handleMessage}
            onMeetupRequest={handleMeetupRequest}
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

export default AIMatches;
