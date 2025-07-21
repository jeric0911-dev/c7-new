
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import PostCreator from '@/components/live-news/PostCreator';
import PostCard from '@/components/live-news/PostCard';
import FloatingQRButton from '@/components/FloatingQRButton';

interface PostMedia {
  url: string;
  type: 'image' | 'video';
  name: string;
}

interface Post {
  id: string;
  user_id: string;
  event_id?: string;
  content: string;
  media: PostMedia[];
  post_type: string;
  status: string;
  created_at: string;
  created_by_name: string;
  created_by_image?: string;
}

const LiveNewsStream = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const eventId = searchParams.get('eventId');
  
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEventCreator, setIsEventCreator] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [hasJoinedEvent, setHasJoinedEvent] = useState(false);

  // Check if user has joined the event and get permissions
  useEffect(() => {
    const checkUserAccess = async () => {
      if (!user || !eventId) {
        setLoading(false);
        return;
      }

      try {
        // Check if user has joined the event
        const { data: participation } = await supabase
          .from('event_participants')
          .select('*')
          .eq('user_id', user.id)
          .eq('event_id', eventId)
          .eq('status', 'active')
          .single();

        setHasJoinedEvent(!!participation);

        // Check if user is event creator or admin
        const { data: event } = await supabase
          .from('events')
          .select('created_by')
          .eq('id', eventId)
          .single();

        const { data: userRole } = await supabase
          .rpc('get_user_role', { _user_id: user.id });

        setIsEventCreator(
          event?.created_by === user.id || 
          userRole === 'master_admin' || 
          userRole === 'event_admin'
        );

        // Get user profile
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        setUserProfile(profile);

      } catch (error) {
        console.error('Error checking user access:', error);
      }
      
      setLoading(false);
    };

    checkUserAccess();
  }, [user, eventId]);

  // Load posts
  useEffect(() => {
    const loadPosts = async () => {
      if (!eventId) return;

      try {
        const { data, error } = await supabase
          .from('posts')
          .select('*')
          .eq('event_id', eventId)
          .eq('status', 'active')
          .order('created_at', { ascending: false });

        if (error) throw error;
        
        // Transform the data to match our Post interface
        const transformedPosts: Post[] = (data || []).map(post => ({
          id: post.id,
          user_id: post.user_id,
          event_id: post.event_id,
          content: post.content || '',
          media: Array.isArray(post.media) ? post.media as unknown as PostMedia[] : [],
          post_type: post.post_type,
          status: post.status,
          created_at: post.created_at,
          created_by_name: post.created_by_name || 'Anonymous',
          created_by_image: post.created_by_image
        }));
        
        setPosts(transformedPosts);
      } catch (error) {
        console.error('Error loading posts:', error);
        toast({
          title: "Error",
          description: "Failed to load posts",
          variant: "destructive"
        });
      }
    };

    loadPosts();
  }, [eventId, toast]);

  const handleCreatePost = async (content: string, media: PostMedia[]) => {
    if (!user || !eventId || !userProfile) return;

    try {
      const { data, error } = await supabase
        .from('posts')
        .insert({
          user_id: user.id,
          event_id: eventId,
          content,
          media: media as any,
          post_type: 'general',
          status: 'active',
          created_by_name: userProfile.name || 'Anonymous',
          created_by_image: userProfile.photo
        })
        .select()
        .single();

      if (error) throw error;

      // Transform the returned data to match our Post interface
      const newPost: Post = {
        id: data.id,
        user_id: data.user_id,
        event_id: data.event_id,
        content: data.content || '',
        media: Array.isArray(data.media) ? data.media as unknown as PostMedia[] : [],
        post_type: data.post_type,
        status: data.status,
        created_at: data.created_at,
        created_by_name: data.created_by_name || 'Anonymous',
        created_by_image: data.created_by_image
      };

      setPosts(prev => [newPost, ...prev]);
      toast({
        title: "Post Created",
        description: "Your post has been added to the news feed!",
      });
    } catch (error) {
      console.error('Error creating post:', error);
      toast({
        title: "Error",
        description: "Failed to create post",
        variant: "destructive"
      });
    }
  };

  const handleDeletePost = async (postId: string) => {
    try {
      const { error } = await supabase
        .from('posts')
        .update({ status: 'deleted' })
        .eq('id', postId);

      if (error) throw error;

      setPosts(prev => prev.filter(post => post.id !== postId));
      toast({
        title: "Post Deleted",
        description: "The post has been removed from the feed",
      });
    } catch (error) {
      console.error('Error deleting post:', error);
      toast({
        title: "Error",
        description: "Failed to delete post",
        variant: "destructive"
      });
    }
  };

  const handleBlockUser = async (userId: string, userName: string) => {
    if (!eventId) return;

    try {
      const { error } = await supabase
        .from('blocked_users')
        .insert({
          user_id: userId,
          event_id: eventId,
          blocked_by: user?.id,
          reason: 'Blocked by event admin'
        });

      if (error) throw error;

      // Remove all posts by this user from the feed
      setPosts(prev => prev.filter(post => post.user_id !== userId));
      
      toast({
        title: "User Blocked",
        description: `${userName} has been blocked from this event`,
      });
    } catch (error) {
      console.error('Error blocking user:', error);
      toast({
        title: "Error",
        description: "Failed to block user",
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <ShieldAlert size={64} className="text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2 text-white">Sign In Required</h1>
          <p className="text-gray-400 mb-6">Please sign in to access the live news stream.</p>
          <Button onClick={() => navigate('/login')} className="bg-purple-600 hover:bg-purple-700">
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  if (!hasJoinedEvent && !isEventCreator) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <ShieldAlert size={64} className="text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2 text-white">Access Denied</h1>
          <p className="text-gray-400 mb-6">You must join this event to access the live news stream.</p>
          <Button onClick={() => navigate('/news')} className="bg-purple-600 hover:bg-purple-700">
            Go to News Page
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900/30 via-indigo-900/30 to-slate-900/30 backdrop-blur-sm border-b border-purple-500/20">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              onClick={() => navigate(-1)} 
              className="p-2 text-white hover:bg-purple-800/30 border border-purple-400/20"
            >
              <ArrowLeft size={24} />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Live News Stream
              </h1>
              <p className="text-purple-200 text-sm">
                Share updates, photos, and videos with event attendees
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Post Creator */}
        {(hasJoinedEvent || isEventCreator) && (
          <PostCreator onCreatePost={handleCreatePost} />
        )}

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-purple-200 text-lg">No posts yet</p>
              <p className="text-purple-300 text-sm mt-2">Be the first to share something!</p>
            </div>
          ) : (
            posts.map((post) => (
              <PostCard 
                key={post.id} 
                post={post}
                isEventCreator={isEventCreator}
                onDeletePost={handleDeletePost}
                onBlockUser={handleBlockUser}
                currentUserId={user?.id}
              />
            ))
          )}
        </div>
      </div>

      {/* Floating QR Scanner Button */}
      <FloatingQRButton />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-800/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default LiveNewsStream;
