
import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Search, ArrowLeft, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Contact {
  id: string;
  name: string;
  profession: string;
  image?: string;
}

const contactsData: Contact[] = [
  { id: '1', name: 'Sarah Chen', profession: 'Software Developer', image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face' },
  { id: '2', name: 'Marcus Johnson', profession: 'Graphic Designer', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' },
  { id: '3', name: 'Elena Rodriguez', profession: 'Artist', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face' },
  { id: '4', name: 'David Kim', profession: 'Musician', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
  { id: '5', name: 'Rachel Green', profession: 'Writer', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face' },
  { id: '6', name: 'Alex Thompson', profession: 'Photographer', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face' },
  { id: '7', name: 'Maya Patel', profession: 'UX Designer', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face' },
  { id: '8', name: 'James Wilson', profession: 'Data Scientist', image: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face' },
];

const Contacts = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredContacts = contactsData.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.profession.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const groupedContacts = filteredContacts.reduce((acc, contact) => {
    const profession = contact.profession;
    if (!acc[profession]) {
      acc[profession] = [];
    }
    acc[profession].push(contact);
    return acc;
  }, {} as Record<string, Contact[]>);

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
              Contacts
            </h1>
            <p className="text-gray-400 text-sm">
              Connect with professionals and talented individuals
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
          <Input
            type="text"
            placeholder="Search by name or profession..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-input border-border text-foreground placeholder-muted-foreground"
          />
        </div>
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
                    className="flex items-center gap-3 p-3 bg-secondary/20 rounded-lg border border-border hover:bg-secondary/30 transition-colors cursor-pointer"
                  >
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={contact.image} alt={contact.name} />
                      <AvatarFallback className="bg-muted text-muted-foreground">
                        <User size={20} />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-foreground font-medium truncate">{contact.name}</h3>
                      <p className="text-muted-foreground text-sm truncate">{contact.profession}</p>
                    </div>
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

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Contacts;
