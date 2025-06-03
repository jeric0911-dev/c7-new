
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
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate(-1)} className="p-2">
              <ArrowLeft size={24} />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Live News Stream
              </h1>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Real-time event updates and posts
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Post Creator */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6 p-4">
          <div className="flex items-center gap-3 mb-4">
            <Avatar className="w-10 h-10">
              <AvatarImage src="" />
              <AvatarFallback className="bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300">
                <User size={16} />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 relative">
              <Textarea
                value={postContent}
                onChange={e => setPostContent(e.target.value)}
                placeholder="What's on your mind?"
                className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 pr-10 resize-none bg-gray-100 dark:bg-gray-700 rounded-full px-4 py-3"
              />
              <button
                type="button"
                onClick={handleVoiceRecording}
                className="absolute right-3 top-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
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
          <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-600">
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
                <div className="flex items-center gap-2 text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 transition-colors px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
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
                <div className="flex items-center gap-2 text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 transition-colors px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                  <FileText size={20} />
                  <span className="text-sm font-medium">PDF</span>
                </div>
              </label>
            </div>
            
            <Button
              type="button"
              onClick={handleCreatePost}
              disabled={!postContent.trim() && postFiles.length === 0}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6"
            >
              Post
            </Button>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white dark:bg-gray-800 rounded-lg shadow">
              {/* Post Header */}
              <div className="flex items-center gap-3 p-4 pb-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300">
                    <User size={16} />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">Event Admin</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{post.timestamp.toLocaleString()}</p>
                </div>
              </div>
              
              {/* Post Content */}
              {post.content && (
                <div className="px-4 pb-3">
                  <p className="text-gray-900 dark:text-white whitespace-pre-wrap">{post.content}</p>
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
                          className="w-full rounded-lg"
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

              {/* Post Actions */}
              <div className="border-t border-gray-200 dark:border-gray-600 px-4 py-3">
                <div className="flex items-center justify-between text-gray-500 dark:text-gray-400">
                  <button className="flex items-center gap-2 hover:text-blue-500 transition-colors">
                    <span>👍</span>
                    <span className="text-sm">Like</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-blue-500 transition-colors">
                    <span>💬</span>
                    <span className="text-sm">Comment</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-blue-500 transition-colors">
                    <span>📤</span>
                    <span className="text-sm">Share</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveNewsStream;
