
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User, Camera, FileText, Mic, MicOff, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PostFile {
  url: string;
  type: 'image' | 'video' | 'pdf';
  name: string;
}

interface PostCreatorProps {
  onCreatePost: (content: string, files: PostFile[]) => void;
}

const PostCreator = ({ onCreatePost }: PostCreatorProps) => {
  const { toast } = useToast();
  const [postContent, setPostContent] = useState('');
  const [postFiles, setPostFiles] = useState<PostFile[]>([]);
  const [isRecording, setIsRecording] = useState(false);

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

  const handleSubmit = () => {
    if (postContent.trim() || postFiles.length > 0) {
      onCreatePost(postContent, postFiles);
      setPostContent('');
      setPostFiles([]);
    }
  };

  return (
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
            onChange={(e) => {
              const files = e.target.files;
              if (files) {
                Array.from(files).forEach(file => {
                  const reader = new FileReader();
                  reader.onload = event => {
                    setPostFiles(prev => [...prev, {
                      url: event.target?.result as string,
                      type: 'pdf',
                      name: file.name
                    }]);
                  };
                  reader.readAsDataURL(file);
                });
              }
            }}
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
          onClick={handleSubmit}
          disabled={!postContent.trim() && postFiles.length === 0}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-6 border-0"
        >
          Post
        </Button>
      </div>
    </div>
  );
};

export default PostCreator;
