
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import ProfileCard from './ProfileCard';
import { useFavoriteContacts } from '@/hooks/useFavoriteContacts';

interface Profile {
  id: string;
  name: string;
  profession: string;
  mission: string;
  image: string;
}

const matchedProfiles: Profile[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    profession: 'Software Developer',
    mission: 'Passionate about creating innovative solutions that bridge the gap between technology and human needs.',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    profession: 'Graphic Designer',
    mission: 'Dedicated to visual storytelling that inspires and connects people.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    profession: 'Artist',
    mission: 'Through my art, I aim to explore the depths of human emotion and experience.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '4',
    name: 'David Kim',
    profession: 'Musician',
    mission: 'Music is my universal language. I create melodies that transcend boundaries.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: '5',
    name: 'Rachel Green',
    profession: 'Writer',
    mission: 'Words have the power to change the world. I write to give voice to the voiceless.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face'
  }
];

const ProfileGrid = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { favoriteContacts, toggleFavorite, isFavorite } = useFavoriteContacts();

  const handleToggleFavorite = (profileId: string) => {
    const profile = matchedProfiles.find(p => p.id === profileId);
    if (profile) {
      toggleFavorite(profileId, profile.name);
    }
  };

  const handleMessage = (profile: Profile) => {
    navigate('/direct-message', {
      state: { contactName: profile.name }
    });
  };

  const handleMeetupRequest = (profile: Profile) => {
    navigate('/meetup-request', {
      state: { contactName: profile.name }
    });
  };

  return (
    <div className="px-6 space-y-4">
      {matchedProfiles.map(profile => (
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
  );
};

export default ProfileGrid;
