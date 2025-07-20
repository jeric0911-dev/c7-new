import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Newspaper } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PostCard from '@/components/live-news/PostCard';
import PostComposer from '@/components/live-news/PostComposer';
import SurveyCard from '@/components/live-news/SurveyCard';
import FloatingQRButton from '@/components/FloatingQRButton';
import { supabase } from '@/integrations/supabase/client';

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
  type?: 'meet';
  meetDetails?: {
    title: string;
    time: string;
    location: string;
    capacity: number;
    rsvpCount: number;
    questions: {
      id: string;
      question: string;
      author: string;
      timestamp: Date;
      response: string | null;
    }[];
  };
}

interface Survey {
  id: string;
  title: string;
  description?: string;
  survey_type: string;
  options: string[];
  created_at: string;
  expires_at?: string;
  is_active: boolean;
}

interface FeedItem {
  id: string;
  type: 'post' | 'survey';
  timestamp: Date;
  data: Post | Survey;
}

const News = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState<Post[]>([]);
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);

  // Load posts and surveys
  useEffect(() => {
    const loadFeedData = async () => {
      // Meet post - moved to top with current timestamp
      const meetPost: Post = {
        id: 'meet-session',
        content: `📅 Meet & Greet Session with C7Link Founders

Join us for an exclusive Q&A session with the C7Link team!

🕐 Time: Today at 3:00 PM - 4:00 PM
📍 Location: Main Conference Room (Building A, 2nd Floor)
👥 Capacity: 50 attendees

This is your chance to:
• Ask questions about our platform and vision
• Network with fellow entrepreneurs
• Get insights into the future of professional networking
• Share your feedback and suggestions

Don't miss this opportunity to connect directly with our team!`,
        files: [],
        timestamp: new Date(), // Current timestamp to appear at top
        type: 'meet',
        meetDetails: {
          title: 'C7Link Founders Q&A Session',
          time: 'Today at 3:00 PM - 4:00 PM',
          location: 'Main Conference Room (Building A, 2nd Floor)',
          capacity: 50,
          rsvpCount: 23,
          questions: [
            {
              id: 'q1',
              question: 'What inspired you to create C7Link?',
              author: 'Sarah M.',
              timestamp: new Date('2024-01-15T12:00:00Z'),
              response: 'Great question! We noticed that traditional networking events often lack follow-up mechanisms. C7Link bridges that gap by making connections lasting and meaningful.'
            },
            {
              id: 'q2',
              question: 'How do you plan to scale globally?',
              author: 'James K.',
              timestamp: new Date('2024-01-15T12:15:00Z'),
              response: null
            }
          ]
        }
      };

      // Load demo post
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
        timestamp: new Date(Date.now() - 1800000) // 30 minutes ago
      };

      // C7Link Pitch slides post
      const c7LinkPitchPost: Post = {
        id: 'c7link-pitch',
        content: `C7Link Pitch - Download Slides

🚀 A.I Powered Event Networking App

Meet the right people, at the right time, in the right way.

Key Features:
• Missional Profiles
• A.I Matchmaker  
• Reusable Saved Messages
• Meetup Request with Calendar
• QR Code Contact Add
• Search By Profession or Skills

Download the complete presentation slides below!`,
        files: [
          {
            url: '/lovable-uploads/65a6b683-b6ee-46b7-ba3b-339cf97e89bd.png',
            type: 'image' as const,
            name: 'c7link-slide-1.png'
          },
          {
            url: '/lovable-uploads/68fddac2-8ca0-47a2-91e8d3d1aaf7bbf9.png',
            type: 'image' as const,
            name: 'c7link-slide-2.png'
          },
          {
            url: '/lovable-uploads/f9b21293-9c49-41f3-a715-859686cf6e33.png',
            type: 'image' as const,
            name: 'c7link-slide-3.png'
          },
          {
            url: '/lovable-uploads/d9a63fbc-7531-4b46-a860-345e2c2e1620.png',
            type: 'image' as const,
            name: 'c7link-slide-4.png'
          },
          {
            url: '/lovable-uploads/2647e8f5-ecab-4fb2-9262-c753ccac8162.png',
            type: 'image' as const,
            name: 'c7link-slide-5.png'
          },
          {
            url: '/lovable-uploads/a249e206-20cf-49f5-9f60-6cd9a5e4a935.png',
            type: 'image' as const,
            name: 'c7link-slide-6.png'
          },
          {
            url: '/lovable-uploads/08dbf462-7987-4356-a4a7-e2f9bcdadb6f.png',
            type: 'image' as const,
            name: 'c7link-slide-7.png'
          },
          {
            url: '/lovable-uploads/e0f8dfb4-6f6c-4efb-a7f9-5aa299879570.png',
            type: 'image' as const,
            name: 'c7link-slide-8.png'
          }
        ],
        timestamp: new Date(Date.now() - 3600000) // 1 hour ago
      };

      setPosts([meetPost, demoliciousPost, c7LinkPitchPost]);

      // Add sample survey
      const sampleSurvey: Survey = {
        id: 'sample-survey-1',
        title: 'Event Feedback Survey',
        description: 'Help us improve future events by sharing your feedback',
        survey_type: 'multiple_choice',
        options: [
          'Excellent - exceeded expectations',
          'Very Good - met expectations',
          'Good - mostly satisfied',
          'Fair - some improvements needed',
          'Poor - significant improvements needed'
        ],
        created_at: new Date(Date.now() - 1800000).toISOString(), // 30 minutes ago
        expires_at: null,
        is_active: true
      };

      // Load surveys from database
      try {
        const { data: surveysData, error } = await supabase
          .from('surveys')
          .select('*')
          .eq('is_public', true)
          .eq('is_active', true)
          .order('created_at', { ascending: false });

        if (error) throw error;
        const dbSurveys = (surveysData || []).map(survey => ({
          ...survey,
          options: Array.isArray(survey.options) 
            ? survey.options.map(opt => String(opt))
            : []
        }));
        
        setSurveys([sampleSurvey, ...dbSurveys]);
      } catch (error) {
        console.error('Error loading surveys:', error);
        setSurveys([sampleSurvey]); // Use sample survey as fallback
      }
    };

    loadFeedData();
  }, []);

  // Merge posts and surveys into unified feed
  useEffect(() => {
    const allItems: FeedItem[] = [
      ...posts.map(post => ({
        id: post.id,
        type: 'post' as const,
        timestamp: post.timestamp,
        data: post
      })),
      ...surveys.map(survey => ({
        id: survey.id,
        type: 'survey' as const,
        timestamp: new Date(survey.created_at),
        data: survey
      }))
    ];

    // Sort by timestamp (newest first)
    allItems.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    setFeedItems(allItems);
  }, [posts, surveys]);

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
          <Button 
            variant="outline" 
            className="bg-purple-600/20 border-purple-500/30 text-purple-200 hover:bg-purple-600/30 hover:text-white text-sm whitespace-nowrap"
          >
            Meet
          </Button>
        </div>

        {/* Facebook-style Post Composer - Always Visible */}
        <PostComposer 
          onCreatePost={handleCreatePost}
          onCancel={() => {}} // No cancel needed since it's always visible
          isAlwaysVisible={true}
        />

        {/* Unified Feed */}
        <div className="space-y-4">
          {feedItems.length > 0 ? (
            feedItems.map((item) => {
              if (item.type === 'post') {
                return <PostCard key={item.id} post={item.data as Post} />;
              } else {
                return <SurveyCard key={item.id} survey={item.data as Survey} />;
              }
            })
          ) : (
            <div className="text-center py-8 sm:py-12">
              <Newspaper size={48} className="text-gray-500 mx-auto mb-3" />
              <h3 className="text-lg sm:text-xl font-semibold text-gray-300 mb-2">No content yet</h3>
              <p className="text-gray-500 text-sm sm:text-base">Check back later for event updates, announcements, and surveys.</p>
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
