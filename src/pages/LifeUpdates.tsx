
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Video, Plus } from 'lucide-react';
import FooterNavigation from '@/components/FooterNavigation';
import VideoPlayer from '@/components/life-updates/VideoPlayer';
import VideoGrid from '@/components/life-updates/VideoGrid';
import LifeUpdatesSearch from '@/components/life-updates/LifeUpdatesSearch';
import C7Bot from '@/components/life-updates/C7Bot';

interface LifeUpdate {
  id: string;
  userId: string;
  userName: string;
  userImage: string;
  videoUrl: string;
  caption: string;
  timestamp: Date;
  likes: number;
  comments: number;
  profession?: string;
  skills?: string[];
  relationship?: string;
}

interface SearchFilters {
  category: string;
  relationship: string;
  popularity: string;
}

const mockLifeUpdates: LifeUpdate[] = [
  {
    id: '1',
    userId: '1',
    userName: 'Sarah Chen',
    userImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    caption: 'Just finished an amazing coding session! Working on a new React project 🚀',
    timestamp: new Date('2024-01-15T10:30:00'),
    likes: 24,
    comments: 8,
    profession: 'Software Developer',
    skills: ['React', 'TypeScript', 'Node.js'],
    relationship: 'Co-workers'
  },
  {
    id: '2',
    userId: '2',
    userName: 'Marcus Johnson',
    userImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    caption: 'New design inspiration from my morning walk in the city ✨',
    timestamp: new Date('2024-01-14T16:45:00'),
    likes: 42,
    comments: 12,
    profession: 'UI/UX Designer',
    skills: ['Figma', 'Photoshop', 'Design Systems'],
    relationship: 'Friends'
  },
  {
    id: '3',
    userId: '3',
    userName: 'Elena Rodriguez',
    userImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    caption: 'Working on a new art piece today. The colors are coming together beautifully! 🎨',
    timestamp: new Date('2024-01-13T14:20:00'),
    likes: 67,
    comments: 15,
    profession: 'Artist',
    skills: ['Painting', 'Digital Art', 'Color Theory'],
    relationship: 'Family'
  },
  {
    id: '4',
    userId: '4',
    userName: 'David Kim',
    userImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_3mb.mp4',
    caption: 'Just launched my startup! After months of hard work, we\'re finally live 🚀',
    timestamp: new Date('2024-01-12T09:15:00'),
    likes: 156,
    comments: 34,
    profession: 'Entrepreneur',
    skills: ['Business Development', 'Strategy', 'Leadership'],
    relationship: 'Co-workers'
  },
  {
    id: '5',
    userId: '5',
    userName: 'Amara Okafor',
    userImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    caption: 'Teaching my first photography workshop today! So excited to share my passion 📸',
    timestamp: new Date('2024-01-11T13:22:00'),
    likes: 89,
    comments: 19,
    profession: 'Photographer',
    skills: ['Photography', 'Lightroom', 'Portrait Photography'],
    relationship: 'Friends'
  },
  {
    id: '6',
    userId: '6',
    userName: 'Jake Morrison',
    userImage: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&crop=face',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    caption: 'Mountain climbing adventure in the Rockies! The view from up here is incredible 🏔️',
    timestamp: new Date('2024-01-10T07:45:00'),
    likes: 203,
    comments: 27,
    profession: 'Adventure Guide',
    skills: ['Rock Climbing', 'Outdoor Survival', 'First Aid'],
    relationship: 'Friends'
  },
  {
    id: '7',
    userId: '7',
    userName: 'Priya Sharma',
    userImage: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150&h=150&fit=crop&crop=face',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    caption: 'Cooking my grandmother\'s secret recipe for the first time. Hope I don\'t mess this up! 👩‍🍳',
    timestamp: new Date('2024-01-09T18:30:00'),
    likes: 78,
    comments: 22,
    profession: 'Chef',
    skills: ['Culinary Arts', 'Recipe Development', 'Food Styling'],
    relationship: 'Family'
  },
  {
    id: '8',
    userId: '8',
    userName: 'Alex Thompson',
    userImage: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=150&h=150&fit=crop&crop=face',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_3mb.mp4',
    caption: 'Late night coding session fixing bugs. The life of a developer never stops! 💻',
    timestamp: new Date('2024-01-08T23:15:00'),
    likes: 45,
    comments: 11,
    profession: 'Full Stack Developer',
    skills: ['JavaScript', 'Python', 'DevOps'],
    relationship: 'Co-workers'
  },
  {
    id: '9',
    userId: '9',
    userName: 'Luna Martinez',
    userImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    caption: 'Yoga session at sunrise by the beach. Starting the day with mindfulness 🧘‍♀️',
    timestamp: new Date('2024-01-07T06:00:00'),
    likes: 134,
    comments: 28,
    profession: 'Yoga Instructor',
    skills: ['Yoga', 'Meditation', 'Wellness Coaching'],
    relationship: 'Friends'
  }
];

const LifeUpdates = () => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState<number | null>(null);
  const [lifeUpdates] = useState<LifeUpdate[]>(mockLifeUpdates);
  const [filteredUpdates, setFilteredUpdates] = useState<LifeUpdate[]>(mockLifeUpdates);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<SearchFilters>({
    category: 'All',
    relationship: 'All Contacts',
    popularity: 'All'
  });

  const handleAddLifeUpdate = () => {
    console.log('Add Life Update clicked');
  };

  const handleVideoClick = (index: number) => {
    setCurrentVideoIndex(index);
  };

  const handleClosePlayer = () => {
    setCurrentVideoIndex(null);
  };

  const handleVideoAction = (action: string, data?: any) => {
    console.log('C7 Video Action:', action, data);
    
    switch (action) {
      case 'playAll':
        if (filteredUpdates.length > 0) {
          setCurrentVideoIndex(0);
        }
        break;
      case 'play':
        // Resume current video or play first if none selected
        if (currentVideoIndex === null && filteredUpdates.length > 0) {
          setCurrentVideoIndex(0);
        }
        break;
      case 'pause':
        // Pause functionality would be handled by VideoPlayer
        break;
      case 'stop':
        setCurrentVideoIndex(null);
        break;
      case 'playMyUpdates':
        // Filter to show only user's updates (would need user ID)
        console.log('Playing user\'s updates');
        break;
      default:
        console.log('Unhandled action:', action);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    filterUpdates(value, filters);
  };

  const handleFiltersChange = (newFilters: SearchFilters) => {
    setFilters(newFilters);
    filterUpdates(searchTerm, newFilters);
  };

  const filterUpdates = (search: string, currentFilters: SearchFilters) => {
    let filtered = [...lifeUpdates];

    // Apply search term
    if (search.trim()) {
      filtered = filtered.filter(update => {
        const searchLower = search.toLowerCase();
        const matchesName = update.userName.toLowerCase().includes(searchLower);
        const matchesProfession = update.profession?.toLowerCase().includes(searchLower);
        const matchesSkills = update.skills?.some(skill => skill.toLowerCase().includes(searchLower));
        const matchesCaption = update.caption.toLowerCase().includes(searchLower);
        
        return matchesName || matchesProfession || matchesSkills || matchesCaption;
      });
    }

    // Apply relationship filter
    if (currentFilters.relationship !== 'All Contacts') {
      filtered = filtered.filter(update => update.relationship === currentFilters.relationship);
    }

    // Apply popularity sorting
    if (currentFilters.popularity === 'Most Popular') {
      filtered.sort((a, b) => (b.likes + b.comments) - (a.likes + a.comments));
    } else if (currentFilters.popularity === 'Most Recent') {
      filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    } else if (currentFilters.popularity === 'Most Liked') {
      filtered.sort((a, b) => b.likes - a.likes);
    } else if (currentFilters.popularity === 'Most Commented') {
      filtered.sort((a, b) => b.comments - a.comments);
    }

    setFilteredUpdates(filtered);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-20">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Life Updates
          </h1>
          <Button
            onClick={handleAddLifeUpdate}
            className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-6 py-3 flex items-center gap-2"
          >
            <Plus size={20} />
            <Video size={20} />
            Add Life Update
          </Button>
        </div>

        {/* AI Search */}
        <LifeUpdatesSearch
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
          filters={filters}
          onFiltersChange={handleFiltersChange}
        />
      </div>

      {/* Video Grid */}
      <div className="px-6">
        <VideoGrid 
          lifeUpdates={filteredUpdates}
          onVideoClick={handleVideoClick}
        />
        
        {filteredUpdates.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No life updates found matching your search criteria.</p>
          </div>
        )}
      </div>

      {/* Full Screen Video Player */}
      {currentVideoIndex !== null && (
        <VideoPlayer
          lifeUpdates={filteredUpdates}
          currentIndex={currentVideoIndex}
          onClose={handleClosePlayer}
          onIndexChange={setCurrentVideoIndex}
        />
      )}

      {/* Enhanced C7 AI Bot */}
      <C7Bot onVideoAction={handleVideoAction} />

      <FooterNavigation />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default LifeUpdates;
