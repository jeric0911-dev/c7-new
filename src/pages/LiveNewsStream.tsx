
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import PostCreator from '@/components/live-news/PostCreator';
import PostCard from '@/components/live-news/PostCard';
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

const LiveNewsStream = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);

  // Check if user is event creator/admin
  const isEventCreator = () => {
    // Check if user is authenticated and has admin privileges
    const adminAuthenticated = localStorage.getItem('adminAuthenticated');
    const adminType = localStorage.getItem('adminType');

    // Return true only if user is a master admin or regular admin
    return adminAuthenticated === 'true' && (adminType === 'master' || adminType === 'regular');
  };

  // Access control - redirect non-creators to news page
  useEffect(() => {
    if (!isEventCreator()) {
      toast({
        title: "Access Denied",
        description: "Only event creators can access the live news stream posting feature.",
        variant: "destructive",
      });
      navigate('/news');
      return;
    }
  }, [navigate, toast]);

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

  // If user is not an event creator, show access denied message
  if (!isEventCreator()) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <ShieldAlert size={64} className="text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
          <p className="text-gray-400 mb-6">Only event creators can access this page.</p>
          <Button onClick={() => navigate('/news')} className="bg-purple-600 hover:bg-purple-700">
            Go to News Page
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-dark-purple/10 to-purple-900/20 text-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-dark-purple/30 via-purple-900/30 to-indigo-900/30 backdrop-blur-sm border-b border-light-purple/30">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate(-1)} className="p-2 text-white hover:bg-dark-purple/30 border border-light-purple/20">
              <ArrowLeft size={24} />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Live News Stream
              </h1>
              <p className="text-purple-200 text-sm">
                Real-time event updates and posts - Event Creator Access
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Post Creator - Only visible to event creators */}
        <PostCreator onCreatePost={handleCreatePost} />

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>

      {/* Floating QR Scanner Button */}
      <FloatingQRButton />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-dark-purple/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default LiveNewsStream;
