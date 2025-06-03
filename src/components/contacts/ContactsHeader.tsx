
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Users, Rss } from 'lucide-react';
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

  const handleLifeUpdatesClick = () => {
    navigate('/life-updates');
  };

  return (
    <div className="p-6 pb-4">
      <div className="flex items-center gap-4 mb-6">
        <div className="relative">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Contacts ({contactsCount})
          </h1>
        </div>
        <Button 
          onClick={handleLifeUpdatesClick} 
          variant="outline" 
          className="rounded-full border-purple-500 hover:bg-purple-600 px-4 py-2 text-zinc-50"
        >
          <Rss size={16} className="mr-2" />
          Life Updates
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
        <Input 
          type="text" 
          placeholder="Search by name, skills, or profession" 
          value={searchTerm} 
          onChange={e => onSearchChange(e.target.value)} 
          className="pl-10 border-purple-500 text-foreground placeholder-muted-foreground bg-gray-950" 
        />
      </div>

      {/* Master Mission Button */}
      <Button 
        onClick={onToggleMissions} 
        variant={showMissions ? "default" : "outline"} 
        className={`mb-6 w-full sm:w-auto text-lg transition-all duration-200 hover:scale-105 ${
          showMissions 
            ? 'bg-purple-600 hover:bg-purple-700 text-white' 
            : 'border-purple-500 text-purple-400 hover:bg-purple-600 hover:text-white'
        }`}
      >
        <Users size={16} className="mr-2" />
        {showMissions ? 'Hide Mission Statements' : 'Show Mission Statements'}
      </Button>
    </div>
  );
};

export default ContactsHeader;
