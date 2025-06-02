
import { useState } from 'react';
import { MessageSquare, RefreshCcw, Heart, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';

const AIMatches = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [favoriteProfiles, setFavoriteProfiles] = useState<Set<string>>(new Set());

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

  const handleToggleFavorite = (profileId: string, profileName: string) => {
    const newFavorites = new Set(favoriteProfiles);
    
    if (favoriteProfiles.has(profileId)) {
      newFavorites.delete(profileId);
      setFavoriteProfiles(newFavorites);
      toast({
        title: "Contact Removed",
        description: `${profileName} has been removed from your contacts.`,
      });
    } else {
      newFavorites.add(profileId);
      setFavoriteProfiles(newFavorites);
      toast({
        title: "Contact Added",
        description: `${profileName} has been added to your contacts.`,
      });
    }
  };

  const handleMessage = (profileName: string) => {
    navigate('/direct-message', { state: { contactName: profileName } });
  };

  const handleMeetupRequest = (profileName: string) => {
    navigate('/meetup-request', { state: { contactName: profileName } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/event')}
            className="text-gray-400 hover:text-white p-2"
          >
            <ArrowLeft size={20} />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              A.I Matches
            </h1>
            <p className="text-gray-400 text-sm">
              Profiles matching your interests
            </p>
          </div>
        </div>

        {/* Match Info */}
        <div className="bg-card/20 border border-border rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <RefreshCcw size={16} className="text-purple-400" />
            <span className="text-sm font-medium text-purple-400">Matched Keywords</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Based on your profile: "designer, creative, AI, technology, entrepreneur, product strategy"
          </p>
        </div>
      </div>

      {/* Profile Cards */}
      <div className="px-6 space-y-4">
        {matchedProfiles.map((profile) => (
          <Card key={profile.id} className="bg-card border-border backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-start gap-4 mb-4">
                <div className="relative">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={profile.image} />
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      {profile.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <div className="flex-1">
                  <h3 className="text-card-foreground font-semibold text-lg">{profile.name}</h3>
                  <p className="text-purple-400 mb-2">{profile.profession}</p>
                  <p className="text-muted-foreground text-sm mb-2">{profile.mission}</p>
                  
                  {/* Match Keywords */}
                  <div className="flex flex-wrap gap-1">
                    {profile.matchKeywords.map((keyword, index) => (
                      <span
                        key={index}
                        className="inline-block px-2 py-1 text-xs bg-purple-600/20 text-purple-300 rounded-full border border-purple-600/30"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1 bg-secondary border-border text-secondary-foreground hover:bg-accent"
                  onClick={() => handleMessage(profile.name)}
                >
                  Message
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1 bg-secondary border-border text-secondary-foreground hover:bg-accent"
                  onClick={() => handleMeetupRequest(profile.name)}
                >
                  Meetup Request
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="bg-secondary border-border text-secondary-foreground hover:bg-accent px-2"
                  onClick={() => handleToggleFavorite(profile.id, profile.name)}
                >
                  <Heart 
                    size={12} 
                    fill={favoriteProfiles.has(profile.id) ? '#a855f7' : 'none'}
                    className={favoriteProfiles.has(profile.id) ? 'text-purple-500' : ''}
                  />
                </Button>
              </div>
            </CardContent>
          </Card>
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
