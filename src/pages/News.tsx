
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Newspaper } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PostCard from '@/components/live-news/PostCard';
import PostComposer from '@/components/live-news/PostComposer';
import FloatingQRButton from '@/components/FloatingQRButton';

interface PostFile {
  url: string;
  type: 'image' | 'video' | 'pdf';
  name: string;
}

interface Post {
  id: string;
  content: string;
  files: PostFile[];
  timestamp: Date;
  isWelcomePost?: boolean;
}

const News = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);

  // Load posts - replace with new Demolicious event post
  useEffect(() => {
    const demoliciousPost: Post = {
      id: 'demolicious-event',
      content: `Join us at the next Demolicious!

Details
AUGUST Demolicious will be at the westside UpStart Collective location!

::::::: Please use the form below to apply to pitch for 2025!:::::::::

Demolicious is back! This monthly pitch event brings together founders and the community to learn about what is being built here and around Portland.

How this all works: If you are a founder, you will apply to pitch here. Don't worry. "Apply" simply means you want to pitch, but there's no real competitive process to be accepted. We just want to see what you're working on before we put you in front of a room full of people.

You will be given 3 minutes to pitch at the event.

The audience will be given a QR code to vote for their favorite pitch. The one with the most votes will go home with the Demolicious Championship belt.

Teams Pitching:
TBD

Will you be the next founder to pitch!?!`,
      files: [{
        url: '/lovable-uploads/4c532dd0-1e42-430c-9b95-3e471050ed96.png',
        type: 'image' as const,
        name: 'demolicious-event-header.png'
      }],
      timestamp: new Date()
    };

    setPosts([demoliciousPost]);
  }, []);

  const handleCreatePost = (content: string, files: PostFile[]) => {
    const newPost: Post = {
      id: `post-${Date.now()}`,
      content,
      files,
      timestamp: new Date()
    };
    setPosts(prev => [newPost, ...prev]);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-20">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-600 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-3 py-3">
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => navigate(-1)} className="p-2 text-white hover:bg-purple-800/30">
              <ArrowLeft size={20} />
            </Button>
            <div className="flex items-center gap-2">
              <Newspaper size={24} className="text-purple-400" />
              <div>
                <h1 className="text-lg sm:text-2xl font-bold text-white">
                  News & Updates
                </h1>
                <p className="text-purple-200 text-xs sm:text-sm">
                  Official event announcements and updates
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-3 sm:px-4 py-4">
        {/* Action Buttons */}
        <div className="flex gap-2 mb-4 overflow-x-auto">
          <Button 
            variant="outline" 
            onClick={() => navigate('/survey-create')}
            className="bg-purple-600/20 border-purple-500/30 text-purple-200 hover:bg-purple-600/30 hover:text-white text-sm whitespace-nowrap"
          >
            Add Survey
          </Button>
          <Button 
            variant="outline" 
            className="bg-purple-600/20 border-purple-500/30 text-purple-200 hover:bg-purple-600/30 hover:text-white text-sm whitespace-nowrap"
          >
            Upload Slides
          </Button>
        </div>

        {/* Facebook-style Post Composer - Always Visible */}
        <PostComposer 
          onCreatePost={handleCreatePost}
          onCancel={() => {}} // No cancel needed since it's always visible
          isAlwaysVisible={true}
        />

        {/* Posts Feed */}
        <div className="space-y-4">
          {posts.length > 0 ? (
            posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          ) : (
            <div className="text-center py-8 sm:py-12">
              <Newspaper size={48} className="text-gray-500 mx-auto mb-3" />
              <h3 className="text-lg sm:text-xl font-semibold text-gray-300 mb-2">No posts yet</h3>
              <p className="text-gray-500 text-sm sm:text-base">Check back later for event updates and announcements.</p>
            </div>
          )}
        </div>

        {/* Link to Live News Stream */}
        <div className="mt-6 sm:mt-8 text-center">
          <Button
            onClick={() => navigate('/livenewsstream')}
            className="bg-purple-600 hover:bg-purple-700 text-white text-sm sm:text-base px-4 sm:px-6"
          >
            View Live News Stream
          </Button>
        </div>
      </div>

      {/* Floating QR Scanner Button */}
      <FloatingQRButton />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gray-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gray-600/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default News;
