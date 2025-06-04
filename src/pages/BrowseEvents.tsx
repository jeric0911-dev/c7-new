
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, Lock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import FooterNavigation from '@/components/FooterNavigation';

interface Event {
  id: string;
  title: string;
  location: string;
  date: string;
  description: string;
  attendees: number;
  maxAttendees: number;
  isPrivate: boolean;
  recentlyAdded: boolean;
  previewProfiles: {
    id: string;
    name: string;
    image: string;
    profession: string;
  }[];
}

const BrowseEvents = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // Sample events data
  const events: Event[] = [
    {
      id: '1',
      title: 'Startup Founders: Where are they... now?',
      location: 'Portland, OR',
      date: '2024-06-15',
      description: 'Connect with startup founders and entrepreneurs in the Portland area.',
      attendees: 15,
      maxAttendees: 50,
      isPrivate: true,
      recentlyAdded: true,
      previewProfiles: [
        {
          id: '1',
          name: 'Sarah Chen',
          image: 'https://images.unsplash.com/photo-1494790108755-2616b612b436?w=100&h=100&fit=crop',
          profession: 'Tech Entrepreneur'
        },
        {
          id: '2',
          name: 'Mike Rodriguez',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
          profession: 'Startup Founder'
        },
        {
          id: '3',
          name: 'Emily Johnson',
          image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
          profession: 'Product Manager'
        }
      ]
    },
    {
      id: '2',
      title: 'Tech Meetup Seattle',
      location: 'Seattle, WA',
      date: '2024-06-20',
      description: 'Monthly tech meetup for developers and engineers in the Seattle area.',
      attendees: 32,
      maxAttendees: 75,
      isPrivate: true,
      recentlyAdded: false,
      previewProfiles: [
        {
          id: '4',
          name: 'David Kim',
          image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
          profession: 'Software Engineer'
        },
        {
          id: '5',
          name: 'Lisa Wang',
          image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
          profession: 'UX Designer'
        },
        {
          id: '6',
          name: 'Alex Thompson',
          image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
          profession: 'DevOps Engineer'
        }
      ]
    },
    {
      id: '3',
      title: 'Creative Professionals Network',
      location: 'San Francisco, CA',
      date: '2024-06-25',
      description: 'Networking event for creative professionals, designers, and artists.',
      attendees: 28,
      maxAttendees: 60,
      isPrivate: true,
      recentlyAdded: true,
      previewProfiles: [
        {
          id: '7',
          name: 'Maria Garcia',
          image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
          profession: 'Graphic Designer'
        },
        {
          id: '8',
          name: 'James Wilson',
          image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
          profession: 'Art Director'
        },
        {
          id: '9',
          name: 'Rachel Brown',
          image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop',
          profession: 'Photographer'
        }
      ]
    }
  ];

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEventClick = (event: Event) => {
    // Show limited preview - user can see event but can't interact
    navigate(`/event-preview/${event.id}`, { state: { event } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 border-b border-purple-500/30">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent mb-4">
            Browse Events
          </h1>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              type="text"
              placeholder="Search by location, title, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-purple-500 bg-gray-950/50 text-foreground placeholder-muted-foreground"
            />
          </div>
        </div>
      </div>

      {/* Events List */}
      <div className="p-6 space-y-6">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">No events found matching your search.</p>
          </div>
        ) : (
          filteredEvents.map((event) => (
            <Card 
              key={event.id} 
              className="bg-card/80 border-purple-500/30 cursor-pointer hover:border-purple-400/50 transition-colors"
              onClick={() => handleEventClick(event)}
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-foreground">{event.title}</CardTitle>
                      {event.recentlyAdded && (
                        <Badge variant="secondary" className="bg-purple-600/20 text-purple-300">
                          New
                        </Badge>
                      )}
                    </div>
                    
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={16} />
                        <span>{event.attendees}/{event.maxAttendees} attendees</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-purple-400">
                    <Lock size={16} />
                    <span className="text-xs">Private</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-foreground mb-4">{event.description}</p>
                
                {/* Preview Profiles */}
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-3">Event Members Preview</h4>
                  <div className="flex gap-3">
                    {event.previewProfiles.map((profile) => (
                      <div key={profile.id} className="flex flex-col items-center">
                        <Avatar className="w-12 h-12 mb-2">
                          <AvatarImage src={profile.image} />
                          <AvatarFallback className="bg-muted text-muted-foreground">
                            {profile.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs text-center text-foreground font-medium">
                          {profile.name}
                        </span>
                        <span className="text-xs text-center text-muted-foreground">
                          {profile.profession}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Join Prompt */}
                <div className="mt-4 p-3 bg-purple-900/20 border border-purple-500/30 rounded-lg">
                  <p className="text-sm text-purple-200">
                    <Lock className="inline w-4 h-4 mr-1" />
                    This is a private event. You need an invitation link or QR code to join and interact with members.
                  </p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <FooterNavigation />
    </div>
  );
};

export default BrowseEvents;
