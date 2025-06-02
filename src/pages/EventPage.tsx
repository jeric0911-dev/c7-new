
import { useState } from 'react';
import { MessageSquare, RefreshCcw, Heart, Newspaper, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';

const EventPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [favoriteProfiles, setFavoriteProfiles] = useState<Set<string>>(new Set());
  const [activeButton, setActiveButton] = useState<'crowd' | 'ai-match'>('crowd');
  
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <img src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=300&fit=crop" alt="Event Header" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 bg-zinc-950">
        {/* Event Title */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Surge 2025</h1>
            <p className="text-gray-400 text-lg">Portland, OR</p>
          </div>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2">
            <Newspaper size={20} />
          </Button>
        </div>

        {/* Admin Profile and Contact */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src="" />
              <AvatarFallback className="bg-muted text-muted-foreground">
                A
              </AvatarFallback>
            </Avatar>
            <span className="text-white font-medium">Admin</span>
          </div>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2">
            <MessageSquare size={20} />
          </Button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-8">
          <Button variant="outline" onClick={handleCrowdClick} className={`flex-1 border-purple-400 py-4 text-lg font-semibold flex items-center gap-2 ${activeButton === 'crowd' ? 'bg-purple-900 text-white hover:bg-purple-800 border-purple-400' : 'bg-purple-900 text-white hover:bg-purple-800 border-purple-400'}`}>
            <RefreshCcw size={20} />
            CROWD
          </Button>
          
          <Button variant="outline" onClick={handleAiMatchClick} className={`flex-1 py-4 text-lg font-semibold flex items-center gap-2 ${activeButton === 'ai-match' ? 'bg-transparent text-purple-400 hover:bg-purple-950/20 border-purple-500' : 'bg-transparent text-purple-400 hover:bg-purple-950/20 border-purple-500'}`}>
            <RefreshCcw size={20} />
            A.I Match
          </Button>
        </div>

        {/* Profile Cards */}
        <div className="space-y-4">
          {/* Profile Card 1 */}
          <Card className="bg-card border-border backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-start gap-4 mb-4">
                <div className="relative">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src="https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=100&h=100&fit=crop" />
                    <AvatarFallback className="bg-muted text-muted-foreground">JS</AvatarFallback>
                  </Avatar>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-card-foreground font-semibold text-lg">Jane Smith</h3>
                      <p className="text-purple-400 mb-2">Software Engineer</p>
                      <p className="text-sm text-zinc-50">Building innovative tech solutions to connect people and transform communities through code.</p>
                    </div>
                    
                    {/* 3-dot menu */}
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-gray-400 hover:text-white p-1"
                        >
                          <MoreVertical size={16} />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-48 p-1">
                        <div className="flex flex-col">
                          <Button
                            variant="ghost"
                            className="justify-start text-left h-auto p-2 text-sm"
                            onClick={() => navigate('/report-abuse/jane-smith', { 
                              state: { 
                                profile: {
                                  id: 'jane-smith',
                                  name: 'Jane Smith',
                                  profession: 'Software Engineer',
                                  mission: 'Building innovative tech solutions to connect people and transform communities through code.',
                                  image: 'https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=100&h=100&fit=crop',
                                  matchKeywords: []
                                }
                              }
                            })}
                          >
                            Report Abuse or Block
                          </Button>
                          {isCurrentUserAdmin && (
                            <Button
                              variant="ghost"
                              className="justify-start text-left h-auto p-2 text-sm text-red-600 hover:text-red-600"
                              onClick={() => toast({
                                title: "User Removed",
                                description: "Jane Smith has been removed from the event.",
                              })}
                            >
                              Remove User
                            </Button>
                          )}
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 justify-center">
                <Button size="sm" variant="outline" className="flex-1 bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent font-bold">
                  Message
                </Button>
                <Button size="sm" variant="outline" className="flex-1 bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent font-bold">
                  Meetup Request
                </Button>
                <Button size="sm" variant="outline" className="bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent px-2" onClick={() => handleToggleFavorite('jane-smith', 'Jane Smith')}>
                  <Heart size={25} fill={favoriteProfiles.has('jane-smith') ? '#a855f7' : 'none'} className={favoriteProfiles.has('jane-smith') ? 'text-purple-500' : ''} />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Profile Card 2 */}
          <Card className="bg-card border-border backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-start gap-4 mb-4">
                <div className="relative">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src="https://images.unsplash.com/photo-1485833077593-4278bba3f11f?w=100&h=100&fit=crop" />
                    <AvatarFallback className="bg-muted text-muted-foreground">MJ</AvatarFallback>
                  </Avatar>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-card-foreground font-semibold text-lg">Michael Johnson</h3>
                      <p className="text-purple-400 mb-2">Creative Director</p>
                      <p className="text-sm text-zinc-50">Passionate about visual storytelling and creating meaningful brand experiences that inspire.</p>
                    </div>
                    
                    {/* 3-dot menu */}
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-gray-400 hover:text-white p-1"
                        >
                          <MoreVertical size={16} />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-48 p-1">
                        <div className="flex flex-col">
                          <Button
                            variant="ghost"
                            className="justify-start text-left h-auto p-2 text-sm"
                            onClick={() => navigate('/report-abuse/michael-johnson', { 
                              state: { 
                                profile: {
                                  id: 'michael-johnson',
                                  name: 'Michael Johnson',
                                  profession: 'Creative Director',
                                  mission: 'Passionate about visual storytelling and creating meaningful brand experiences that inspire.',
                                  image: 'https://images.unsplash.com/photo-1485833077593-4278bba3f11f?w=100&h=100&fit=crop',
                                  matchKeywords: []
                                }
                              }
                            })}
                          >
                            Report Abuse or Block
                          </Button>
                          {isCurrentUserAdmin && (
                            <Button
                              variant="ghost"
                              className="justify-start text-left h-auto p-2 text-sm text-red-600 hover:text-red-600"
                              onClick={() => toast({
                                title: "User Removed",
                                description: "Michael Johnson has been removed from the event.",
                              })}
                            >
                              Remove User
                            </Button>
                          )}
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 justify-center">
                <Button size="sm" variant="outline" className="flex-1 bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent font-bold">
                  Message
                </Button>
                <Button size="sm" variant="outline" className="flex-1 bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent font-bold">
                  Meetup Request
                </Button>
                <Button size="sm" variant="outline" className="bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent px-2" onClick={() => handleToggleFavorite('michael-johnson', 'Michael Johnson')}>
                  <Heart size={25} fill={favoriteProfiles.has('michael-johnson') ? '#a855f7' : 'none'} className={favoriteProfiles.has('michael-johnson') ? 'text-purple-500' : ''} />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Profile Card 3 */}
          <Card className="bg-card border-border backdrop-blur-sm">
            <CardContent className="p-4">
              <div className="flex items-start gap-4 mb-4">
                <div className="relative">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src="https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=100&h=100&fit=crop" />
                    <AvatarFallback className="bg-muted text-muted-foreground">SD</AvatarFallback>
                  </Avatar>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-card-foreground font-semibold text-lg">Sarah Davis</h3>
                      <p className="text-purple-400 mb-2">Data Scientist</p>
                      <p className="text-sm text-zinc-50">Using data insights to solve complex problems and drive positive change in healthcare and beyond.</p>
                    </div>
                    
                    {/* 3-dot menu */}
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-gray-400 hover:text-white p-1"
                        >
                          <MoreVertical size={16} />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-48 p-1">
                        <div className="flex flex-col">
                          <Button
                            variant="ghost"
                            className="justify-start text-left h-auto p-2 text-sm"
                            onClick={() => navigate('/report-abuse/sarah-davis', { 
                              state: { 
                                profile: {
                                  id: 'sarah-davis',
                                  name: 'Sarah Davis',
                                  profession: 'Data Scientist',
                                  mission: 'Using data insights to solve complex problems and drive positive change in healthcare and beyond.',
                                  image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=100&h=100&fit=crop',
                                  matchKeywords: []
                                }
                              }
                            })}
                          >
                            Report Abuse or Block
                          </Button>
                          {isCurrentUserAdmin && (
                            <Button
                              variant="ghost"
                              className="justify-start text-left h-auto p-2 text-sm text-red-600 hover:text-red-600"
                              onClick={() => toast({
                                title: "User Removed",
                                description: "Sarah Davis has been removed from the event.",
                              })}
                            >
                              Remove User
                            </Button>
                          )}
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 justify-center">
                <Button size="sm" variant="outline" className="flex-1 bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent font-bold">
                  Message
                </Button>
                <Button size="sm" variant="outline" className="flex-1 bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent font-bold">
                  Meetup Request
                </Button>
                <Button size="sm" variant="outline" className="bg-secondary border-purple-400 text-secondary-foreground hover:bg-accent px-2" onClick={() => handleToggleFavorite('sarah-davis', 'Sarah Davis')}>
                  <Heart size={25} fill={favoriteProfiles.has('sarah-davis') ? '#a855f7' : 'none'} className={favoriteProfiles.has('sarah-davis') ? 'text-purple-500' : ''} />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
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
