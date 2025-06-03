
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User, Camera, FileText, Mic, MicOff, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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

const EventPostCreator = () => {
  const { toast } = useToast();
  const [postContent, setPostContent] = useState('');
  const [postFiles, setPostFiles] = useState<PostFile[]>([]);
  const [isRecording, setIsRecording] = useState(false);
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

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, fileType: 'image' | 'video' | 'pdf') => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = e => {
          setPostFiles(prev => [...prev, {
            url: e.target?.result as string,
            type: fileType,
            name: file.name
          }]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeFile = (index: number) => {
    setPostFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleVoiceRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      toast({
        title: "Recording Stopped",
        description: "Voice recording has been processed.",
      });
    } else {
      setIsRecording(true);
      toast({
        title: "Recording Started",
        description: "Speak now to convert to text.",
      });
    }
  };

  const handleCreatePost = () => {
    if (postContent.trim() || postFiles.length > 0) {
      const newPost: Post = {
        id: Date.now().toString(),
        content: postContent,
        files: [...postFiles],
        timestamp: new Date()
      };
      
      setPosts(prev => [newPost, ...prev]);
      console.log('Creating post:', newPost);
      
      toast({
        title: "Post Created",
        description: "Your post has been added to the news feed!",
      });
      setPostContent('');
      setPostFiles([]);
    }
  };

  return (
    <div className="space-y-4">
      {/* Display existing posts first - Facebook style */}
      {posts.map((post) => (
        <div key={post.id} className="bg-secondary/10 border border-border rounded-lg p-4">
          <div className="flex items-center gap-3 mb-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src="" />
              <AvatarFallback className="bg-muted text-muted-foreground">
                <User size={16} />
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-foreground">Event Admin</p>
              <p className="text-xs text-muted-foreground">{post.timestamp.toLocaleString()}</p>
            </div>
          </div>
          
          {post.content && (
            <p className="text-foreground mb-3 whitespace-pre-wrap">{post.content}</p>
          )}
          
          {post.files.length > 0 && (
            <div className="grid grid-cols-1 gap-2">
              {post.files.map((file, index) => (
                <div key={index} className="relative">
                  {file.type === 'image' && (
                    <img
                      src={file.url}
                      alt={`Post image ${index + 1}`}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  )}
                  {file.type === 'video' && (
                    <div className="w-full h-64 bg-gray-800 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-gray-300">▶</span>
                        </div>
                        <span className="text-xs text-gray-400">{file.name}</span>
                      </div>
                    </div>
                  )}
                  {file.type === 'pdf' && (
                    <div className="w-full h-32 bg-red-900/20 rounded-lg flex items-center justify-center">
                      <FileText size={32} className="text-red-400" />
                      <span className="text-xs text-gray-400 ml-2">{file.name}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Post Creator at the bottom - Facebook style */}
      <div className="bg-secondary/10 border border-border rounded-lg p-4">
        {/* Post Header */}
        <div className="flex items-center gap-3 mb-4">
          <Avatar className="w-10 h-10">
            <AvatarImage src="" />
            <AvatarFallback className="bg-muted text-muted-foreground">
              <User size={16} />
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 relative">
            <Textarea
              value={postContent}
              onChange={e => setPostContent(e.target.value)}
              placeholder="Post news, updates, event details or even literary PDF's."
              className="bg-input border-border text-foreground placeholder-muted-foreground min-h-[60px] resize-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 pr-10"
            />
            <button
              type="button"
              onClick={handleVoiceRecording}
              className="absolute right-2 top-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
          </div>
        </div>

        {/* Files Preview */}
        {postFiles.length > 0 && (
          <div className="grid grid-cols-2 gap-2 mb-4">
            {postFiles.map((file, index) => (
              <div key={index} className="relative">
                {file.type === 'image' && (
                  <img
                    src={file.url}
                    alt={`Post image ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                )}
                {file.type === 'video' && (
                  <div className="w-full h-32 bg-gray-800 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-1">
                        <span className="text-gray-300 text-xs">▶</span>
                      </div>
                      <span className="text-xs text-gray-400">{file.name}</span>
                    </div>
                  </div>
                )}
                {file.type === 'pdf' && (
                  <div className="w-full h-32 bg-red-900/20 rounded-lg flex items-center justify-center">
                    <FileText size={32} className="text-red-400" />
                    <span className="text-xs text-gray-400 ml-2">{file.name}</span>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1 hover:bg-black/70"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Post Actions */}
        <div className="space-y-3 pt-3 border-t border-border">
          <div className="flex items-center gap-4">
            {/* Combined Photo/Video Upload */}
            <input
              type="file"
              accept="image/*,video/*"
              multiple
              onChange={(e) => {
                const files = e.target.files;
                if (files) {
                  Array.from(files).forEach(file => {
                    const fileType = file.type.startsWith('image/') ? 'image' : 'video';
                    const reader = new FileReader();
                    reader.onload = event => {
                      setPostFiles(prev => [...prev, {
                        url: event.target?.result as string,
                        type: fileType,
                        name: file.name
                      }]);
                    };
                    reader.readAsDataURL(file);
                  });
                }
              }}
              className="hidden"
              id="post-media"
            />
            <Label htmlFor="post-media" className="cursor-pointer">
              <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <Camera size={20} />
              </div>
            </Label>

            {/* PDF Upload */}
            <input
              type="file"
              accept=".pdf"
              multiple
              onChange={(e) => handleFileUpload(e, 'pdf')}
              className="hidden"
              id="post-pdfs"
            />
            <Label htmlFor="post-pdfs" className="cursor-pointer">
              <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <FileText size={20} />
                <span className="text-sm font-medium">PDF</span>
              </div>
            </Label>
          </div>
          
          <Button
            type="button"
            onClick={handleCreatePost}
            disabled={!postContent.trim() && postFiles.length === 0}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Post
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EventPostCreator;
