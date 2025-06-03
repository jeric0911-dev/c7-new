
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import PostCreator from '@/components/live-news/PostCreator';
import PostCard from '@/components/live-news/PostCard';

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

const LiveNewsStream = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);

  // Add welcome post on component mount
  useEffect(() => {
    const welcomePost: Post = {
      id: 'welcome-post',
      content: 'Welcome to Surge 2025! 🎉\n\nWe\'re excited to have you here. Connect with fellow attendees, share updates, and make the most of this amazing event!',
      files: [{
        url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=300&fit=crop',
        type: 'image' as const,
        name: 'event-header.jpg'
      }],
      timestamp: new Date(),
      isWelcomePost: true
    };
    
    setPosts([welcomePost]);
  }, []);

  const handleCreatePost = (content: string, files: PostFile[]) => {
    const newPost: Post = {
      id: Date.now().toString(),
      content,
      files: [...files],
      timestamp: new Date()
    };
    
    setPosts(prev => [newPost, ...prev]);
    console.log('Creating post:', newPost);
    
    toast({
      title: "Post Created",
      description: "Your post has been added to the news feed!",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900/50 via-indigo-900/50 to-slate-900/50 backdrop-blur-sm border-b border-purple-500/20">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate(-1)} className="p-2 text-white hover:bg-purple-800/30">
              <ArrowLeft size={24} />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Live News Stream
              </h1>
              <p className="text-purple-200 text-sm">
                Real-time event updates and posts
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Post Creator */}
        <PostCreator onCreatePost={handleCreatePost} />

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default LiveNewsStream;
