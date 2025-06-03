
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User, Camera, FileVideo, FileText, Mic, MicOff, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PostFile {
  url: string;
  type: 'image' | 'video' | 'pdf';
  name: string;
}

const EventPostCreator = () => {
  const { toast } = useToast();
  const [postContent, setPostContent] = useState('');
  const [postFiles, setPostFiles] = useState<PostFile[]>([]);
  const [isRecording, setIsRecording] = useState(false);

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
      console.log('Creating post:', { content: postContent, files: postFiles });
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
      <div className="bg-secondary/10 border border-border rounded-lg p-4">
        {/* Post Header */}
        <div className="flex items-center gap-3 mb-4">
          <Avatar className="w-10 h-10">
            <AvatarImage src="" />
            <AvatarFallback className="bg-muted text-muted-foreground">
              <User size={16} />
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <Textarea
              value={postContent}
              onChange={e => setPostContent(e.target.value)}
              placeholder="Post news, updates, event details or even literary PDF's."
              className="bg-input border-border text-foreground placeholder-muted-foreground min-h-[60px] resize-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0"
            />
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
                    <FileVideo size={32} className="text-gray-400" />
                    <span className="text-xs text-gray-400 ml-2">{file.name}</span>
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
            {/* Photo Upload */}
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => handleFileUpload(e, 'image')}
              className="hidden"
              id="post-images"
            />
            <Label htmlFor="post-images" className="cursor-pointer">
              <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <Camera size={20} />
                <span className="text-sm font-medium">Photo</span>
              </div>
            </Label>

            {/* Video Upload */}
            <input
              type="file"
              accept="video/*"
              multiple
              onChange={(e) => handleFileUpload(e, 'video')}
              className="hidden"
              id="post-videos"
            />
            <Label htmlFor="post-videos" className="cursor-pointer">
              <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <FileVideo size={20} />
                <span className="text-sm font-medium">Video</span>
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

            {/* Voice to Text */}
            <button
              type="button"
              onClick={handleVoiceRecording}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
              <span className="text-sm font-medium">
                {isRecording ? 'Stop' : 'Voice'}
              </span>
            </button>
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
