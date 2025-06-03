
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Video, Plus } from 'lucide-react';
import FooterNavigation from '@/components/FooterNavigation';
import VideoPlayer from '@/components/life-updates/VideoPlayer';
import VideoGrid from '@/components/life-updates/VideoGrid';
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
    comments: 8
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
    comments: 12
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
    comments: 15
  }
];

const LifeUpdates = () => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState<number | null>(null);
  const [lifeUpdates] = useState<LifeUpdate[]>(mockLifeUpdates);

  const handleAddLifeUpdate = () => {
    console.log('Add Life Update clicked');
    // Future: Navigate to video recording/upload page
  };

  const handleVideoClick = (index: number) => {
    setCurrentVideoIndex(index);
  };

  const handleClosePlayer = () => {
    setCurrentVideoIndex(null);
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
      </div>

      {/* Video Grid */}
      <div className="px-6">
        <VideoGrid 
          lifeUpdates={lifeUpdates}
          onVideoClick={handleVideoClick}
        />
      </div>

      {/* Full Screen Video Player */}
      {currentVideoIndex !== null && (
        <VideoPlayer
          lifeUpdates={lifeUpdates}
          currentIndex={currentVideoIndex}
          onClose={handleClosePlayer}
          onIndexChange={setCurrentVideoIndex}
        />
      )}

      {/* C7 AI Bot */}
      <C7Bot />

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
