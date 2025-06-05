
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Users } from 'lucide-react';

interface ContactsHeaderProps {
  contactsCount: number;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  showMissions: boolean;
  onToggleMissions: () => void;
  pageTitle?: string;
}

const ContactsHeader = ({
  contactsCount,
  searchTerm,
  onSearchChange,
  showMissions,
  onToggleMissions,
  pageTitle = "Contacts"
}: ContactsHeaderProps) => {
  return (
    <div className="p-6 pb-4">
      <div className="flex items-center justify-between mb-6">
        <div className="relative">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Contacts
          </h1>
        </div>
        <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          {contactsCount}
        </div>
      </div>

      {/* Pitch and Connect Section */}
      <div className="mb-6 text-center">
        <h2 className="text-xl font-bold text-white mb-2">Pitch and Connect</h2>
        <p className="text-gray-300 text-sm">C7LInk provides multiple ways to meet the right at the right time</p>
      </div>

      {/* Search Bar - Made rounder */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
        <Input 
          type="text" 
          placeholder="Search by event, name, skills, or profession" 
          value={searchTerm} 
          onChange={e => onSearchChange(e.target.value)} 
          className="pl-10 border-purple-500 text-foreground placeholder-muted-foreground bg-gray-950 rounded-full" 
        />
      </div>

      {/* Enhanced Mission Statement Button - Made text white */}
      <Button 
        onClick={onToggleMissions} 
        variant={showMissions ? "default" : "outline"} 
        size="lg"
        className={`mb-6 w-full text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg text-white ${
          showMissions 
            ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 border-0 shadow-purple-500/25' 
            : 'border-2 border-purple-500 hover:bg-gradient-to-r hover:from-purple-600 hover:to-indigo-600 hover:border-transparent bg-transparent backdrop-blur-sm'
        }`}
      >
        <Users size={20} className="mr-3" />
        {showMissions ? 'Hide Mission Statements' : 'Show Mission Statements'}
      </Button>
    </div>
  );
};

export default ContactsHeader;
