
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User } from 'lucide-react';
import FilePreview from './FilePreview';
import PostActions from './PostActions';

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
      <FilePreview files={post.files} />

      {/* Post Actions */}
      <PostActions />
    </div>
  );
};

export default PostCard;
