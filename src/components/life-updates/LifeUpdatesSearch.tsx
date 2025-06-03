
import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface SearchFilters {
  category: string;
  relationship: string;
  popularity: string;
}

interface LifeUpdatesSearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
}

const LifeUpdatesSearch = ({ 
  searchTerm, 
  onSearchChange, 
  filters, 
  onFiltersChange 
}: LifeUpdatesSearchProps) => {
  const [showFilters, setShowFilters] = useState(false);

  const categories = [
    'All', 'Name', 'Profession', 'Skills', 'Event Title'
  ];

  const relationships = [
    'All Contacts', 'Family', 'Friends', 'Spouse', 'Partner', 
    'Co-workers', 'Business Associates', 'Mentors', 'Pastors', 
    'Teachers', 'High School Friends'
  ];

  const popularityOptions = [
    'All', 'Most Popular', 'Most Recent', 'Most Liked', 'Most Commented'
  ];

  const handleFilterChange = (type: keyof SearchFilters, value: string) => {
    onFiltersChange({ ...filters, [type]: value });
  };

  const clearFilters = () => {
    onFiltersChange({ category: 'All', relationship: 'All Contacts', popularity: 'All' });
    onSearchChange('');
  };

  const hasActiveFilters = filters.category !== 'All' || 
                          filters.relationship !== 'All Contacts' || 
                          filters.popularity !== 'All' || 
                          searchTerm.length > 0;

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
        <Input 
          type="text" 
          placeholder="Search life updates by name, skills, profession, or event..." 
          value={searchTerm} 
          onChange={e => onSearchChange(e.target.value)} 
          className="pl-10 pr-20 border-purple-500 text-foreground placeholder-muted-foreground bg-gray-950" 
        />
        <Button
          onClick={() => setShowFilters(!showFilters)}
          variant="ghost"
          size="sm"
          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-purple-400 hover:text-purple-300"
        >
          <Filter size={16} />
        </Button>
      </div>

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-muted-foreground">Filters:</span>
          {filters.category !== 'All' && (
            <Badge variant="secondary" className="bg-purple-600/20 text-purple-300">
              {filters.category}
            </Badge>
          )}
          {filters.relationship !== 'All Contacts' && (
            <Badge variant="secondary" className="bg-purple-600/20 text-purple-300">
              {filters.relationship}
            </Badge>
          )}
          {filters.popularity !== 'All' && (
            <Badge variant="secondary" className="bg-purple-600/20 text-purple-300">
              {filters.popularity}
            </Badge>
          )}
          {searchTerm && (
            <Badge variant="secondary" className="bg-purple-600/20 text-purple-300">
              "{searchTerm}"
            </Badge>
          )}
          <Button
            onClick={clearFilters}
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
          >
            <X size={14} />
            Clear all
          </Button>
        </div>
      )}

      {/* Filter Options */}
      {showFilters && (
        <div className="bg-secondary/20 rounded-lg border border-purple-500/30 p-4 space-y-4">
          {/* Category Filter */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Search Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <Button
                  key={category}
                  onClick={() => handleFilterChange('category', category)}
                  variant={filters.category === category ? 'default' : 'outline'}
                  size="sm"
                  className={filters.category === category 
                    ? 'bg-purple-600 hover:bg-purple-700' 
                    : 'border-purple-500/50 text-purple-300 hover:bg-purple-600/20'
                  }
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Relationship Filter */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Relationship</label>
            <div className="flex flex-wrap gap-2">
              {relationships.map(relationship => (
                <Button
                  key={relationship}
                  onClick={() => handleFilterChange('relationship', relationship)}
                  variant={filters.relationship === relationship ? 'default' : 'outline'}
                  size="sm"
                  className={filters.relationship === relationship 
                    ? 'bg-purple-600 hover:bg-purple-700' 
                    : 'border-purple-500/50 text-purple-300 hover:bg-purple-600/20'
                  }
                >
                  {relationship}
                </Button>
              ))}
            </div>
          </div>

          {/* Popularity Filter */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Sort by Popularity</label>
            <div className="flex flex-wrap gap-2">
              {popularityOptions.map(option => (
                <Button
                  key={option}
                  onClick={() => handleFilterChange('popularity', option)}
                  variant={filters.popularity === option ? 'default' : 'outline'}
                  size="sm"
                  className={filters.popularity === option 
                    ? 'bg-purple-600 hover:bg-purple-700' 
                    : 'border-purple-500/50 text-purple-300 hover:bg-purple-600/20'
                  }
                >
                  {option}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LifeUpdatesSearch;
