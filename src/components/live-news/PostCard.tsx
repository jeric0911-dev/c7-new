
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { User, MoreHorizontal, Trash2, Ban } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import FilePreview from './FilePreview';
import PostActions from './PostActions';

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

interface PostCardProps {
  post: Post;
  isEventCreator?: boolean;
  onDeletePost?: (postId: string) => void;
  onBlockUser?: (userId: string, userName: string) => void;
  currentUserId?: string;
}

const PostCard = ({ post, isEventCreator, onDeletePost, onBlockUser, currentUserId }: PostCardProps) => {
  const isOwnPost = currentUserId === post.user_id;

  return (
    <div className="bg-gradient-to-br from-purple-900/30 via-indigo-900/30 to-slate-900/30 backdrop-blur-sm rounded-lg border border-purple-500/20 shadow-xl">
      {/* Post Header */}
      <div className="flex items-center justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10 border-2 border-purple-400/30">
            <AvatarImage src={post.created_by_image || ""} />
            <AvatarFallback className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white">
              <User size={16} />
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-white">{post.created_by_name}</p>
            <p className="text-xs text-purple-200">{new Date(post.created_at).toLocaleString()}</p>
          </div>
        </div>

        {/* Admin Actions */}
        {isEventCreator && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="text-purple-300 hover:text-white">
                <MoreHorizontal size={16} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-slate-800 border-purple-500/20">
              <DropdownMenuItem 
                onClick={() => onDeletePost?.(post.id)}
                className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
              >
                <Trash2 size={16} className="mr-2" />
                Delete Post
              </DropdownMenuItem>
              {!isOwnPost && (
                <DropdownMenuItem 
                  onClick={() => onBlockUser?.(post.user_id, post.created_by_name)}
                  className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                >
                  <Ban size={16} className="mr-2" />
                  Block User
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      
      {/* Post Content */}
      {post.content && (
        <div className="px-4 pb-3">
          <p className="text-white whitespace-pre-wrap">{post.content}</p>
        </div>
      )}
      
      {/* Post Media */}
      <FilePreview files={post.media} />

      {/* Post Actions */}
      <PostActions />
    </div>
  );
};

export default PostCard;
