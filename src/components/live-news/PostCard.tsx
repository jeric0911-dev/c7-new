
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User, Download, CalendarCheck, MessageSquare, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import FilePreview from './FilePreview';
import PostActions from './PostActions';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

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

interface PostCardProps {
  post: Post;
}

const PostCard = ({ post }: PostCardProps) => {
  const [newQuestion, setNewQuestion] = useState('');
  const [isRSVPed, setIsRSVPed] = useState(false);
  const { toast } = useToast();

  const handleRSVP = () => {
    setIsRSVPed(!isRSVPed);
    toast({
      title: isRSVPed ? "RSVP Cancelled" : "RSVP Confirmed",
      description: isRSVPed ? "You have cancelled your RSVP for this meetup." : "You have successfully RSVP'd for this meetup!",
    });
  };

  const handleAskQuestion = () => {
    if (!newQuestion.trim()) return;
    
    toast({
      title: "Question Submitted",
      description: "Your question has been submitted and will appear below.",
    });
    setNewQuestion('');
  };

  return (
    <div className="bg-gradient-to-br from-purple-900/30 via-indigo-900/30 to-slate-900/30 backdrop-blur-sm rounded-lg border border-purple-500/20 shadow-xl">
      {/* Post Header */}
      <div className="flex items-center gap-3 p-3 sm:p-4 pb-3">
        <Avatar className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-purple-400/30">
          <AvatarImage src="" />
          <AvatarFallback className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white">
            <User size={14} className="sm:size-4" />
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold text-white text-sm sm:text-base">Event Admin</p>
          <p className="text-xs text-purple-200">{post.timestamp.toLocaleString()}</p>
        </div>
      </div>
      
      {/* Post Content */}
      {post.content && (
        <div className="px-3 sm:px-4 pb-3">
          <p className="text-white whitespace-pre-wrap text-sm sm:text-base leading-relaxed">{post.content}</p>
        </div>
      )}
      
      {/* Post Media */}
      {post.id === 'c7link-pitch' ? (
        // Special carousel layout for C7Link pitch slides
        <div className="space-y-4 p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-purple-300">C7Link Pitch Slides</h3>
            <Button
              size="sm"
              className="bg-purple-600 hover:bg-purple-700 text-white"
              onClick={() => {
                // Create a simple download trigger - in a real app this would be a zip file
                const link = document.createElement('a');
                link.href = post.files[0]?.url || '';
                link.download = 'C7Link-Pitch-Slides';
                link.click();
              }}
            >
              <Download size={16} className="mr-2" />
              Download
            </Button>
          </div>
          
          <Carousel className="w-full">
            <CarouselContent>
              {post.files.map((file, index) => (
                <CarouselItem key={index}>
                  <div className="relative group">
                    <img
                      src={file.url}
                      alt={file.name}
                      className="w-full h-auto rounded-lg border border-gray-600"
                    />
                    <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-white">
                      {index + 1} / {post.files.length}
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
          
          <div className="text-sm text-gray-400 text-center">
            Swipe or use arrows to navigate slides
          </div>
        </div>
      ) : (
        <FilePreview files={post.files} />
      )}

      {/* Meet Functionality */}
      {post.type === 'meet' && post.meetDetails && (
        <div className="p-3 sm:p-4 border-t border-purple-500/20">
          {/* RSVP Section */}
          <div className="flex items-center justify-between mb-4 p-3 bg-purple-900/20 rounded-lg">
            <div className="flex items-center gap-2">
              <CalendarCheck size={20} className="text-purple-400" />
              <span className="text-white text-sm">
                {post.meetDetails.rsvpCount + (isRSVPed ? 1 : 0)} / {post.meetDetails.capacity} attending
              </span>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={handleRSVP}
                className={isRSVPed ? 
                  "bg-green-600 hover:bg-green-700 text-white" : 
                  "bg-purple-600 hover:bg-purple-700 text-white"
                }
              >
                <CalendarCheck size={16} className="mr-1" />
                {isRSVPed ? 'RSVP\'d' : 'RSVP'}
              </Button>
            </div>
          </div>

          {/* Ask Question Section */}
          <div className="mb-4">
            <div className="flex gap-2 mb-3">
              <Input
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="Ask a question..."
                className="bg-purple-900/20 border-purple-500/30 text-white placeholder:text-purple-300"
                onKeyDown={(e) => e.key === 'Enter' && handleAskQuestion()}
              />
              <Button
                size="sm"
                onClick={handleAskQuestion}
                disabled={!newQuestion.trim()}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                <Send size={16} />
              </Button>
            </div>
          </div>

          {/* Questions Display */}
          {post.meetDetails.questions.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-purple-300 font-semibold flex items-center gap-2">
                <MessageSquare size={16} />
                Questions ({post.meetDetails.questions.length})
              </h4>
              {post.meetDetails.questions.map((question) => (
                <div key={question.id} className="bg-purple-900/10 rounded-lg p-3 border border-purple-500/20">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-purple-300 text-sm font-medium">{question.author}</span>
                    <span className="text-purple-400 text-xs">
                      {question.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-white text-sm mb-2">{question.question}</p>
                  {question.response ? (
                    <div className="bg-purple-800/20 rounded p-2 border-l-2 border-purple-400">
                      <p className="text-purple-200 text-sm font-medium mb-1">Response:</p>
                      <p className="text-white text-sm">{question.response}</p>
                    </div>
                  ) : (
                    <p className="text-purple-400 text-xs italic">Awaiting response...</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Post Actions */}
      <PostActions />
    </div>
  );
};

export default PostCard;
