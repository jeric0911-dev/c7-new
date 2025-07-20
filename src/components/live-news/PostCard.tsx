
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
}

interface PostCardProps {
  post: Post;
}

const PostCard = ({ post }: PostCardProps) => {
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

      {/* Post Actions */}
      <PostActions />
    </div>
  );
};

export default PostCard;
