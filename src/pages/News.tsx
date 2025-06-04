
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Newspaper } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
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

const News = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);

  // Load posts - in a real app, this would fetch from an API or shared state
  useEffect(() => {
    // Sample posts that would typically come from the live news stream
    const samplePosts: Post[] = [
      {
        id: 'welcome-post',
        content: 'Welcome to Surge 2025! 🎉\n\nWe\'re excited to have you here. Connect with fellow attendees, share updates, and make the most of this amazing event!',
        files: [{
          url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=300&fit=crop',
          type: 'image' as const,
          name: 'event-header.jpg'
        }],
        timestamp: new Date('2025-06-03T10:00:00'),
        isWelcomePost: true
      },
      {
        id: 'pdf-test-post',
        content: 'Event Program & Speaker Bios 📋\n\nDownload the complete event program with detailed speaker biographies and session descriptions.',
        files: [{
          url: 'data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iago8PAovVHlwZSAvQ2F0YWxvZwovUGFnZXMgMiAwIFIKPj4KZW5kb2JqCgoyIDAgb2JqCjw8Ci9UeXBlIC9QYWdlcwovS2lkcyBbMyAwIFJdCi9Db3VudCAxCj4+CmVuZG9iagoKMyAwIG9iago8PAovVHlwZSAvUGFnZQovUGFyZW50IDIgMCBSCi9NZWRpYUJveCBbMCAwIDYxMiA3OTJdCi9Db250ZW50cyA0IDAgUgovUmVzb3VyY2VzIDw8Ci9Gb250IDw8Ci9GMSA1IDAgUgo+Pgo+Pgo+PgplbmRvYmoKCjQgMCBvYmoKPDwKL0xlbmd0aCA0NAo+PgpzdHJlYW0KQlQKL0YxIDEyIFRmCjEwMCA3MDBUZAooU3VyZ2UgMjAyNSBFdmVudCBQcm9ncmFtKSBUagpFVAplbmRzdHJlYW0KZW5kb2JqCgo1IDAgb2JqCjw8Ci9UeXBlIC9Gb250Ci9TdWJ0eXBlIC9UeXBlMQovQmFzZUZvbnQgL0hlbHZldGljYQo+PgplbmRvYmoKCnhyZWYKMCA2CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAwOSAwMDAwMCBuIAowMDAwMDAwMDU4IDAwMDAwIG4gCjAwMDAwMDAxMTUgMDAwMDAgbiAKMDAwMDAwMDI1NCAwMDAwMCBuIAowMDAwMDAwMzQ4IDAwMDAwIG4gCnRyYWlsZXIKPDwKL1NpemUgNgovUm9vdCAxIDAgUgo+PgpzdGFydHhyZWYKNDQ1CiUlRU9G',
          type: 'pdf' as const,
          name: 'surge-2025-program.pdf'
        }],
        timestamp: new Date('2025-06-03T09:00:00')
      },
      {
        id: 'schedule-update',
        content: 'Schedule Update 📅\n\nPlease note that the afternoon keynote has been moved to the main auditorium. All other sessions remain as planned.',
        files: [],
        timestamp: new Date('2025-06-03T11:30:00')
      },
      {
        id: 'networking-reminder',
        content: 'Don\'t forget about tonight\'s networking mixer! 🍹\n\nJoin us at 7 PM in the Sky Lounge for drinks, conversation, and great connections.',
        files: [{
          url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=400&fit=crop',
          type: 'image' as const,
          name: 'networking-event.jpg'
        }],
        timestamp: new Date('2025-06-03T15:00:00')
      }
    ];
    
    setPosts(samplePosts);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header */}
      <div className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-600">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate(-1)} className="p-2 text-white hover:bg-purple-800/30">
              <ArrowLeft size={24} />
            </Button>
            <div className="flex items-center gap-3">
              <Newspaper size={28} className="text-purple-400" />
              <div>
                <h1 className="text-2xl font-bold text-white">
                  News & Updates
                </h1>
                <p className="text-purple-200 text-sm">
                  Official event announcements and updates
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.length > 0 ? (
            posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          ) : (
            <div className="text-center py-12">
              <Newspaper size={64} className="text-gray-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-300 mb-2">No posts yet</h3>
              <p className="text-gray-500">Check back later for event updates and announcements.</p>
            </div>
          )}
        </div>

        {/* Link to Live News Stream */}
        <div className="mt-8 text-center">
          <Button 
            onClick={() => navigate('/livenewsstream')}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            View Live News Stream
          </Button>
        </div>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gray-600/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gray-600/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default News;
