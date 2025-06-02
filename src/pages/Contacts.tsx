
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Search, ArrowLeft, User, Eye, Users, MessageCircle, Calendar, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

interface Contact {
  id: string;
  name: string;
  profession: string;
  image?: string;
  mission?: string;
  eventTitle?: string;
}

const contactsData: Contact[] = [
  { 
    id: '1', 
    name: 'Sarah Chen', 
    profession: 'Software Developer', 
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    mission: 'Passionate about creating innovative solutions that bridge the gap between technology and human needs. I believe in building software that makes a meaningful impact on people\'s lives.',
    eventTitle: 'Surge 2025'
  },
  { 
    id: '2', 
    name: 'Marcus Johnson', 
    profession: 'Graphic Designer', 
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    mission: 'Dedicated to visual storytelling that inspires and connects people. My goal is to create designs that not only look beautiful but also communicate powerful messages.',
    eventTitle: 'Creative Summit 2024'
  },
  { 
    id: '3', 
    name: 'Elena Rodriguez', 
    profession: 'Artist', 
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    mission: 'Through my art, I aim to explore the depths of human emotion and experience. I believe art has the power to heal, inspire, and bring communities together.',
    eventTitle: 'Art Connect 2024'
  },
  { 
    id: '4', 
    name: 'David Kim', 
    profession: 'Musician', 
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    mission: 'Music is my universal language. I create melodies that transcend boundaries and bring people together, fostering connection and understanding through sound.',
    eventTitle: 'Music Fest 2024'
  },
  { 
    id: '5', 
    name: 'Rachel Green', 
    profession: 'Writer', 
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
    mission: 'Words have the power to change the world. I write to give voice to the voiceless and to share stories that matter, inspiring others to take action.',
    eventTitle: 'Writers Conference 2024'
  },
  { 
    id: '6', 
    name: 'Alex Thompson', 
    profession: 'Photographer', 
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    mission: 'I capture moments that tell stories and preserve memories. Through my lens, I aim to show the beauty in everyday life and document the human experience.',
    eventTitle: 'Photo Expo 2024'
  },
  { 
    id: '7', 
    name: 'Maya Patel', 
    profession: 'UX Designer', 
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face',
    mission: 'Creating user experiences that are intuitive, accessible, and delightful. I believe good design should make technology invisible and empower users to achieve their goals effortlessly.',
    eventTitle: 'UX Summit 2024'
  },
  { 
    id: '8', 
    name: 'James Wilson', 
    profession: 'Data Scientist', 
    image: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face',
    mission: 'Using data to uncover insights that drive positive change. I\'m passionate about leveraging analytics to solve complex problems and make data-driven decisions that benefit society.',
    eventTitle: 'Data Con 2024'
  },
];

const Contacts = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showMissions, setShowMissions] = useState(false);
  const [favoriteContacts, setFavoriteContacts] = useState<Set<string>>(
    new Set(contactsData.map(contact => contact.id)) // All contacts are in favorites by default
  );

  const filteredContacts = contactsData.filter(contact =>
    favoriteContacts.has(contact.id) && (
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.profession.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const groupedContacts = filteredContacts.reduce((acc, contact) => {
    const profession = contact.profession;
    if (!acc[profession]) {
      acc[profession] = [];
    }
    acc[profession].push(contact);
    return acc;
  }, {} as Record<string, Contact[]>);

  const handleViewProfile = (contact: Contact) => {
    setSelectedContact(contact);
    setIsProfileOpen(true);
  };

  const handleDirectMessage = (contact: Contact) => {
    console.log('Send direct message to:', contact.name);
    navigate('/direct-message');
  };

  const handleMeetupRequest = (contact: Contact) => {
    console.log('Send meetup request to:', contact.name);
    navigate('/meetup-request');
  };

  const handleRemoveFromContacts = (contact: Contact) => {
    const newFavorites = new Set(favoriteContacts);
    newFavorites.delete(contact.id);
    setFavoriteContacts(newFavorites);
    toast({
      title: "Contact Removed",
      description: `${contact.name} has been removed from your C7Link contacts.`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => navigate('/')} className="text-gray-400 hover:text-white p-2">
            <ArrowLeft size={24} />
          </Button>
          <div className="relative">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Contacts ({favoriteContacts.size})
            </h1>
            <p className="text-gray-400 text-sm">
              Connect with professionals and talented individuals
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
          <Input
            type="text"
            placeholder="Search by name or profession..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-input border-border text-foreground placeholder-muted-foreground"
          />
        </div>

        {/* Master Mission Button */}
        <Button
          onClick={() => setShowMissions(!showMissions)}
          variant={showMissions ? "default" : "outline"}
          className="mb-6 w-full sm:w-auto"
        >
          <Users size={16} className="mr-2" />
          {showMissions ? 'Hide Mission Statements' : 'Show Mission Statements'}
        </Button>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6">
        {Object.entries(groupedContacts).map(([profession, contacts]) => (
          <Card key={profession} className="bg-card border-border backdrop-blur-sm mb-6">
            <CardHeader>
              <CardTitle className="text-card-foreground text-lg">{profession}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {contacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="flex flex-col gap-3 p-3 bg-secondary/20 rounded-lg border border-border hover:bg-secondary/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={contact.image} alt={contact.name} />
                        <AvatarFallback className="bg-muted text-muted-foreground">
                          <User size={20} />
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-foreground font-medium truncate">{contact.name}</h3>
                        <p className="text-muted-foreground text-sm truncate">{contact.profession}</p>
                        {contact.eventTitle && (
                          <p className="text-purple-400 text-xs truncate">{contact.eventTitle}</p>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveFromContacts(contact)}
                          className="text-purple-400 hover:text-purple-300 hover:bg-purple-800/30 p-2"
                          title="Remove from contacts"
                        >
                          <Heart 
                            size={16} 
                            fill="currentColor"
                          />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDirectMessage(contact)}
                          className="text-gray-400 hover:text-blue-400 hover:bg-gray-800/30 p-2"
                          title="Send direct message"
                        >
                          <MessageCircle size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleMeetupRequest(contact)}
                          className="text-gray-400 hover:text-green-400 hover:bg-gray-800/30 p-2"
                          title="Request meetup"
                        >
                          <Calendar size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewProfile(contact)}
                          className="text-gray-400 hover:text-gray-200 hover:bg-gray-800/30 p-2"
                          title="View profile"
                        >
                          <Eye size={16} />
                        </Button>
                      </div>
                    </div>
                    {showMissions && (
                      <div className="mt-2 pt-2 border-t border-border/30">
                        <p className="text-muted-foreground text-xs leading-relaxed">
                          {contact.mission || 'No mission statement provided.'}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredContacts.length === 0 && (
          <Card className="bg-card border-border backdrop-blur-sm">
            <CardContent className="text-center py-12">
              <p className="text-muted-foreground">No contacts found matching your search.</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Profile Dialog */}
      <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
        <DialogContent className="bg-card border-border backdrop-blur-sm max-w-md">
          <DialogHeader>
            <DialogTitle className="text-card-foreground text-center">Profile</DialogTitle>
          </DialogHeader>
          {selectedContact && (
            <div className="space-y-6">
              {/* Profile Image */}
              <div className="flex justify-center">
                <Avatar className="w-24 h-24">
                  <AvatarImage src={selectedContact.image} alt={selectedContact.name} />
                  <AvatarFallback className="bg-muted text-muted-foreground">
                    <User size={32} />
                  </AvatarFallback>
                </Avatar>
              </div>

              {/* Name */}
              <div className="text-center">
                <h2 className="text-xl font-bold text-foreground">{selectedContact.name}</h2>
              </div>

              {/* Profession/Skills */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">Profession or Skills</h3>
                <p className="text-foreground">{selectedContact.profession}</p>
              </div>

              {/* Mission Statement */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">Mission Statement</h3>
                <p className="text-foreground text-sm leading-relaxed">
                  {selectedContact.mission || 'No mission statement provided.'}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Contacts;
