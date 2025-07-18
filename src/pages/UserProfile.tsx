import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, MessageCircle, Calendar, Heart, Share2, LinkIcon } from 'lucide-react';
import FooterNavigation from '@/components/FooterNavigation';
import ProfilePictureModal from '@/components/ProfilePictureModal';
import { useFavoriteContacts } from '@/hooks/useFavoriteContacts';

interface UserProfile {
  id: string;
  name: string | null;
  profession: string | null;
  mission: string | null;
  intro: string | null;
  link: string | null;
  photo: string | null;
  video_url: string | null;
  allow_dm: boolean | null;
  allow_meetup_requests: boolean | null;
  allow_add_to_contacts: boolean | null;
  email: string | null;
  qr_code_url: string | null;
  created_at: string | null;
  updated_at: string | null;
}

const UserProfile = () => {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user: currentUser } = useAuth();
  const { isFavorite, toggleFavorite } = useFavoriteContacts();

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Check if this is the current user's profile
  const isOwnProfile = currentUser?.id === userId;

  useEffect(() => {
    const loadProfile = async () => {
      if (!userId) {
        navigate('/event');
        return;
      }

      setIsLoading(true);
      try {
        console.log('Loading user profile for:', userId);

        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', userId)
          .single();

        if (error) {
          console.error('Error loading profile:', error);
          if (error.code === 'PGRST116') {
            toast({
              title: "Profile Not Found",
              description: "This user profile doesn't exist.",
              variant: "destructive"
            });
            navigate('/event');
            return;
          }
          toast({
            title: "Error loading profile",
            description: error.message,
            variant: "destructive"
          });
          return;
        }

        if (data) {
          console.log('Profile loaded:', data);
          setProfile(data as UserProfile);
        }
      } catch (error) {
        console.error('Unexpected error loading profile:', error);
        toast({
          title: "Unexpected Error",
          description: "Failed to load profile. Please try again.",
          variant: "destructive"
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, [userId, navigate, toast]);

  const handleMessage = () => {
    if (!profile) return;

    navigate('/direct-message', {
      state: {
        contact: {
          id: profile.id,
          name: profile.name || 'Anonymous User',
          profession: profile.profession || 'Professional',
          image: profile.photo || '/placeholder.svg',
          mission: profile.mission || 'No mission shared yet.'
        }
      }
    });
  };

  const handleMeetupRequest = () => {
    if (!profile) return;

    navigate('/meetup-request', {
      state: {
        contact: {
          id: profile.id,
          name: profile.name || 'Anonymous User',
          profession: profile.profession || 'Professional',
          image: profile.photo || '/placeholder.svg',
          mission: profile.mission || 'No mission shared yet.'
        }
      }
    });
  };

  const handleToggleContact = () => {
    if (!profile) return;
    toggleFavorite(profile.id, profile.name || 'User');
  };

  const handleShareProfile = () => {
    if (navigator.share) {
      navigator.share({
        title: `${profile?.name || 'User'}'s Profile`,
        text: `Check out ${profile?.name || 'this user'}'s profile on C7Link!`,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied",
        description: "Profile link has been copied to clipboard.",
      });
    }
  };

  const handleVisitLink = () => {
    if (profile?.link) {
      window.open(profile.link, '_blank', 'noopener,noreferrer');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-400 mx-auto mb-4"></div>
          <p className="text-purple-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-purple-400 text-lg mb-2">Profile Not Found</p>
          <Button onClick={() => navigate('/event')} className="mt-4">
            Back to Events
          </Button>
        </div>
      </div>
    );
  }

  const profileIsFavorite = isFavorite(profile.id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="text-purple-400 hover:text-purple-300"
          >
            <ArrowLeft size={20} />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              {isOwnProfile ? 'My Profile' : `${profile.name || 'User'}'s Profile`}
            </h1>
            <p className="text-gray-400 text-sm">
              {profile.profession || 'Professional'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6 space-y-6">
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardContent className="p-6">
            {/* Profile Image and Basic Info */}
            <div className="flex flex-col items-center text-center mb-6">
              <div className="relative mb-4">
                <Avatar
                  className="w-24 h-24 sm:w-32 sm:h-32 cursor-pointer"
                  onClick={() => profile.photo && setIsProfileModalOpen(true)}
                >
                  <AvatarImage src={profile.photo || undefined} className="object-cover" />
                  <AvatarFallback className="bg-muted text-muted-foreground">
                    {profile.name?.split(' ').map(n => n[0]).join('') || 'U'}
                  </AvatarFallback>
                </Avatar>
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">
                {profile.name || 'Anonymous User'}
              </h2>

              {profile.profession && (
                <Badge variant="secondary" className="mb-3">
                  {profile.profession}
                </Badge>
              )}
            </div>

            {/* Mission Statement */}
            {profile.mission && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-3">Mission</h3>
                <p className="text-gray-300 leading-relaxed">{profile.mission}</p>
              </div>
            )}

            {/* Introduction */}
            {profile.intro && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-3">About</h3>
                <p className="text-gray-300 leading-relaxed">{profile.intro}</p>
              </div>
            )}

            {/* Video Introduction */}
            {profile.video_url && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-3">Video Introduction</h3>
                <div className="relative">
                  <video
                    controls
                    className="w-full rounded-lg border border-purple-500/30"
                    src={profile.video_url}
                  />
                </div>
              </div>
            )}

            <Separator className="my-6" />

            {/* Action Buttons */}
            {!isOwnProfile && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {profile.allow_dm !== false && (
                    <Button
                      onClick={handleMessage}
                      className="bg-purple-600 hover:bg-purple-700 text-white"
                    >
                      <MessageCircle size={16} className="mr-2" />
                      Message
                    </Button>
                  )}

                  {profile.allow_meetup_requests !== false && (
                    <Button
                      onClick={handleMeetupRequest}
                      variant="outline"
                      className="border-purple-400 text-purple-400 hover:bg-purple-400/10"
                    >
                      <Calendar size={16} className="mr-2" />
                      Meetup Request
                    </Button>
                  )}
                </div>

                <div className="flex gap-3">
                  {profile.allow_add_to_contacts !== false && (
                    <Button
                      onClick={handleToggleContact}
                      variant="outline"
                      className="flex-1 border-purple-400 text-purple-400 hover:bg-purple-400/10"
                    >
                      <Heart
                        size={16}
                        className="mr-2"
                        fill={profileIsFavorite ? '#a855f7' : 'none'}
                      />
                      {profileIsFavorite ? 'Remove Contact' : 'Add Contact'}
                    </Button>
                  )}

                  <Button
                    onClick={handleShareProfile}
                    variant="outline"
                    className="border-blue-400 text-blue-400 hover:bg-blue-400/10"
                  >
                    <Share2 size={16} />
                  </Button>
                </div>
              </div>
            )}

            {/* Personal Link */}
            {profile.link && (
              <div className="mt-6 pt-4 border-t border-border">
                <Button
                  onClick={handleVisitLink}
                  variant="outline"
                  className="w-full border-green-400 text-green-400 hover:bg-green-400/10"
                >
                  <LinkIcon size={16} className="mr-2" />
                  Visit Personal Link
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Profile Picture Modal */}
      <ProfilePictureModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        imageSrc={profile.photo || undefined}
        name={profile.name || 'Profile Picture'}
      />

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

export default UserProfile; 