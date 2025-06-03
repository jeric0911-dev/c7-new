
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User, Camera, FileText, Mic, MicOff, X, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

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
        <div className="bg-gradient-to-br from-purple-900/30 via-indigo-900/30 to-slate-900/30 backdrop-blur-sm rounded-lg border border-purple-500/20 shadow-xl mb-6 p-4">
          <div className="flex items-center gap-3 mb-4">
            <Avatar className="w-10 h-10 border-2 border-purple-400/30">
              <AvatarImage src="" />
              <AvatarFallback className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white">
                <User size={16} />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 relative">
              <Textarea
                value={postContent}
                onChange={e => setPostContent(e.target.value)}
                placeholder="What's on your mind?"
                className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 pr-10 resize-none bg-purple-800/20 border border-purple-500/30 rounded-full px-4 py-3 text-white placeholder:text-purple-300"
              />
              <button
                type="button"
                onClick={handleVoiceRecording}
                className="absolute right-3 top-3 text-purple-300 hover:text-white transition-colors"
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
                      className="w-full h-32 object-cover rounded-lg border border-purple-500/30"
                    />
                  )}
                  {file.type === 'video' && (
                    <div className="w-full h-32 bg-gradient-to-br from-purple-900/50 to-indigo-900/50 rounded-lg flex items-center justify-center border border-purple-500/30">
                      <div className="text-center">
                        <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-1">
                          <span className="text-white text-xs">▶</span>
                        </div>
                        <span className="text-xs text-purple-200">{file.name}</span>
                      </div>
                    </div>
                  )}
                  {file.type === 'pdf' && (
                    <div className="w-full h-32 bg-gradient-to-br from-red-900/30 to-purple-900/30 rounded-lg flex items-center justify-center border border-purple-500/30">
                      <FileText size={32} className="text-red-400" />
                      <span className="text-xs text-purple-200 ml-2">{file.name}</span>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="absolute top-2 right-2 bg-black/70 text-white rounded-full p-1 hover:bg-black/90"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Post Actions */}
          <div className="flex items-center justify-between pt-3 border-t border-purple-500/20">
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
              <label htmlFor="post-media" className="cursor-pointer">
                <div className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors px-3 py-2 rounded-lg hover:bg-purple-800/30">
                  <Camera size={20} />
                  <span className="text-sm font-medium">Photo/Video</span>
                </div>
              </label>

              {/* PDF Upload */}
              <input
                type="file"
                accept=".pdf"
                multiple
                onChange={(e) => handleFileUpload(e, 'pdf')}
                className="hidden"
                id="post-pdfs"
              />
              <label htmlFor="post-pdfs" className="cursor-pointer">
                <div className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors px-3 py-2 rounded-lg hover:bg-purple-800/30">
                  <FileText size={20} />
                  <span className="text-sm font-medium">PDF</span>
                </div>
              </label>
            </div>
            
            <Button
              type="button"
              onClick={handleCreatePost}
              disabled={!postContent.trim() && postFiles.length === 0}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-6 border-0"
            >
              Post
            </Button>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-gradient-to-br from-purple-900/30 via-indigo-900/30 to-slate-900/30 backdrop-blur-sm rounded-lg border border-purple-500/20 shadow-xl">
              {/* Post Header */}
              <div className="flex items-center gap-3 p-4 pb-3">
                <Avatar className="w-10 h-10 border-2 border-purple-400/30">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-gradient-to-br from-purple-600 to-indigo-600 text-white">
                    <User size={16} />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-white">Event Admin</p>
                  <p className="text-xs text-purple-200">{post.timestamp.toLocaleString()}</p>
                </div>
              </div>
              
              {/* Post Content */}
              {post.content && (
                <div className="px-4 pb-3">
                  <p className="text-white whitespace-pre-wrap">{post.content}</p>
                </div>
              )}
              
              {/* Post Media */}
              {post.files.length > 0 && (
                <div className="px-4 pb-3">
                  {post.files.map((file, index) => (
                    <div key={index} className="mb-2 last:mb-0">
                      {file.type === 'image' && (
                        <img
                          src={file.url}
                          alt={`Post image ${index + 1}`}
                          className="w-full rounded-lg border border-purple-500/30"
                        />
                      )}
                      {file.type === 'video' && (
                        <div className="w-full h-64 bg-gradient-to-br from-purple-900/50 to-indigo-900/50 rounded-lg flex items-center justify-center border border-purple-500/30">
                          <div className="text-center">
                            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-2">
                              <span className="text-white">▶</span>
                            </div>
                            <span className="text-xs text-purple-200">{file.name}</span>
                          </div>
                        </div>
                      )}
                      {file.type === 'pdf' && (
                        <div className="w-full h-32 bg-gradient-to-br from-red-900/30 to-purple-900/30 rounded-lg flex items-center justify-center border border-purple-500/30">
                          <FileText size={32} className="text-red-400" />
                          <span className="text-xs text-purple-200 ml-2">{file.name}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Post Actions */}
              <div className="border-t border-purple-500/20 px-4 py-3">
                <div className="flex items-center justify-between text-purple-200">
                  <button className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                    <span>👍</span>
                    <span className="text-sm">Like</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                    <span>💬</span>
                    <span className="text-sm">Comment</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                    <span>📤</span>
                    <span className="text-sm">Share</span>
                  </button>
                </div>
              </div>
            </div>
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
