
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

interface UserFiltersProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  accountFilter: string;
  setAccountFilter: (filter: string) => void;
}

const UserFilters = ({ searchTerm, setSearchTerm, accountFilter, setAccountFilter }: UserFiltersProps) => {
  return (
    <div className="mb-6">
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search users by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 border-purple-400 bg-gray-900 text-white"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={accountFilter === 'all' ? 'default' : 'outline'}
            onClick={() => setAccountFilter('all')}
            className={accountFilter === 'all' ? 'bg-purple-600' : 'border-purple-400 text-purple-400'}
          >
            All Users
          </Button>
          <Button
            variant={accountFilter === 'paid' ? 'default' : 'outline'}
            onClick={() => setAccountFilter('paid')}
            className={accountFilter === 'paid' ? 'bg-purple-600' : 'border-purple-400 text-purple-400'}
          >
            Paid
          </Button>
          <Button
            variant={accountFilter === 'free' ? 'default' : 'outline'}
            onClick={() => setAccountFilter('free')}
            className={accountFilter === 'free' ? 'bg-purple-600' : 'border-purple-400 text-purple-400'}
          >
            Free
          </Button>
        </div>
      </div>
    </div>
  );
};

export default UserFilters;
