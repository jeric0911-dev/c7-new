
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ArrowLeft, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ContactsHeaderProps {
  contactsCount: number;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  showMissions: boolean;
  onToggleMissions: () => void;
}

const ContactsHeader = ({
  contactsCount,
  searchTerm,
  onSearchChange,
  showMissions,
  onToggleMissions
}: ContactsHeaderProps) => {
  const navigate = useNavigate();

  return (
    <div className="p-6 pb-4">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" onClick={() => navigate('/')} className="text-gray-400 hover:text-white p-2">
          <ArrowLeft size={24} />
        </Button>
        <div className="relative">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Contacts ({contactsCount})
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
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 bg-input border-border text-foreground placeholder-muted-foreground"
        />
      </div>

      {/* Master Mission Button */}
      <Button
        onClick={onToggleMissions}
        variant={showMissions ? "default" : "outline"}
        className="mb-6 w-full sm:w-auto"
      >
        <Users size={16} className="mr-2" />
        {showMissions ? 'Hide Mission Statements' : 'Show Mission Statements'}
      </Button>
    </div>
  );
};

export default ContactsHeader;
