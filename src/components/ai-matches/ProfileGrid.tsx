
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import ProfileCard from './ProfileCard';

// Mock data for AI matched profiles based on keywords
const matchedProfiles = [
  {
    id: 'emma-wilson',
    name: 'Emma Wilson',
    profession: 'UX Designer',
    mission: 'Creating user-centered designs that solve real problems and enhance digital experiences.',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b5fc?w=100&h=100&fit=crop',
    matchKeywords: ['designer', 'creative', 'user experience']
  },
  {
    id: 'alex-chen',
    name: 'Alex Chen',
    profession: 'AI Researcher',
    mission: 'Advancing artificial intelligence to create positive impact on society and human wellbeing.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    matchKeywords: ['AI', 'machine learning', 'technology']
  },
  {
    id: 'maria-garcia',
    name: 'Maria Garcia',
    profession: 'Entrepreneur',
    mission: 'Building sustainable businesses that create meaningful impact in local communities.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    matchKeywords: ['entrepreneur', 'startup', 'business']
  },
  {
    id: 'david-kim',
    name: 'David Kim',
    profession: 'Product Manager',
    mission: 'Bridging the gap between technology and user needs to create products that matter.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    matchKeywords: ['product', 'strategy', 'innovation']
  }
];

const ProfileGrid = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [favoriteProfiles, setFavoriteProfiles] = useState<Set<string>>(new Set());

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

  const handleMessage = (profileName: string) => {
    navigate('/direct-message', {
      state: { contactName: profileName }
    });
  };

  const handleMeetupRequest = (profileName: string) => {
    navigate('/meetup-request', {
      state: { contactName: profileName }
    });
  };

  return (
    <div className="px-6 space-y-4">
      {matchedProfiles.map(profile => (
        <ProfileCard
          key={profile.id}
          profile={profile}
          isFavorite={favoriteProfiles.has(profile.id)}
          onToggleFavorite={handleToggleFavorite}
          onMessage={handleMessage}
          onMeetupRequest={handleMeetupRequest}
        />
      ))}
    </div>
  );
};

export { matchedProfiles };
export default ProfileGrid;
