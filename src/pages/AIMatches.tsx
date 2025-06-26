
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';
import AIMatchesHeader from '@/components/ai-matches/AIMatchesHeader';
import SearchCriteriaEditor from '@/components/ai-matches/SearchCriteriaEditor';
import ProfileMatchCounter from '@/components/ai-matches/ProfileMatchCounter';
import ProfileCard from '@/components/ai-matches/ProfileCard';

const AIMatches = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [favoriteProfiles, setFavoriteProfiles] = useState<Set<string>>(new Set());
  const [searchCriteria, setSearchCriteria] = useState({
    profession: '',
    mission: '',
    interests: ''
  });

  // Mock data for AI matches
  const profiles = [
    {
      id: 'ai-match-1',
      name: 'Emily Chen',
      profession: 'UX Designer',
      mission: 'Creating intuitive digital experiences that solve real user problems and make technology more accessible to everyone.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
      matchKeywords: ['Design Thinking', 'User Research', 'Prototyping']
    },
    {
      id: 'ai-match-2',
      name: 'Marcus Johnson',
      profession: 'Data Scientist',
      mission: 'Using machine learning and statistical analysis to uncover insights that drive business decisions and create positive social impact.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      matchKeywords: ['Machine Learning', 'Python', 'Analytics']
    },
    {
      id: 'ai-match-3',
      name: 'Sofia Rodriguez',
      profession: 'Product Manager',
      mission: 'Bridging the gap between technical teams and business goals to deliver products that truly matter to users and drive growth.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      matchKeywords: ['Strategy', 'Agile', 'User Stories']
    },
    {
      id: 'ai-match-4',
      name: 'James Park',
      profession: 'Full Stack Developer',
      mission: 'Building scalable web applications with clean code and modern technologies that enhance user experience and business efficiency.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      matchKeywords: ['React', 'Node.js', 'TypeScript']
    },
    {
      id: 'ai-match-5',
      name: 'Aisha Patel',
      profession: 'Marketing Strategist',
      mission: 'Crafting compelling brand narratives and data-driven marketing campaigns that connect with audiences and drive meaningful engagement.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
      matchKeywords: ['Brand Strategy', 'Digital Marketing', 'Content']
    },
    {
      id: 'ai-match-6',
      name: 'Robert Kim',
      profession: 'DevOps Engineer',
      mission: 'Streamlining development workflows and building reliable infrastructure that enables teams to deploy with confidence and scale effectively.',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
      matchKeywords: ['AWS', 'Docker', 'CI/CD']
    }
  ];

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
    console.log(`Messaging ${profileName}`);
    toast({
      title: "Message Sent",
      description: `Your message has been sent to ${profileName}.`
    });
  };

  const handleMeetupRequest = (profileName: string) => {
    console.log(`Meetup request sent to ${profileName}`);
    toast({
      title: "Meetup Request Sent",
      description: `Your meetup request has been sent to ${profileName}.`
    });
  };

  const handleSearchUpdate = (criteria: typeof searchCriteria) => {
    setSearchCriteria(criteria);
    console.log('Updated search criteria:', criteria);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header */}
      <AIMatchesHeader />

      {/* Search Criteria Editor */}
      <SearchCriteriaEditor matchedProfilesCount={profiles.length} />

      {/* Match Counter */}
      <ProfileMatchCounter count={profiles.length} />

      {/* Profile Grid */}
      <div className="px-6 space-y-4">
        {profiles.map(profile => (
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

export default AIMatches;
