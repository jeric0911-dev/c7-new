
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
  const [hasInteracted, setHasInteracted] = useState(false);

  const removeFile = (index: number) => {
    setPostFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setPostContent(e.target.value);
    if (!hasInteracted) {
      setHasInteracted(true);
    }
  };

  const handleTextFocus = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
    }
  };

  const handleFileUpload = (files: FileList | null, fileType: 'image' | 'video' | 'pdf') => {
    if (files) {
      if (!hasInteracted) {
        setHasInteracted(true);
      }
      Array.from(files).forEach(file => {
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
      setHasInteracted(false);
    }
  };

  const isButtonActive = hasInteracted && (postContent.trim() || postFiles.length > 0);

  return (
    <div className="bg-black border border-gray-600 rounded-lg shadow-xl mb-6 p-4">
      <div className="flex items-center gap-3 mb-4">
        <Avatar className="w-10 h-10 border-2 border-gray-500">
          <AvatarImage src="" />
          <AvatarFallback className="bg-gray-700 text-white">
            <User size={16} />
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <Textarea
            value={postContent}
            onChange={handleTextChange}
            onFocus={handleTextFocus}
            placeholder="Create an event post"
            className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 resize-none bg-gray-900 border border-gray-600 rounded-full px-4 py-3 text-white placeholder:text-white text-center text-lg placeholder:text-center"
          />
        </div>
        <button
          type="button"
          onClick={handleVoiceRecording}
          className="text-gray-400 hover:text-white transition-colors p-2"
        >
          {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
        </button>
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
                  className="w-full h-32 object-cover rounded-lg border border-gray-600"
                />
              )}
              {file.type === 'video' && (
                <div className="w-full h-32 bg-gray-800 rounded-lg flex items-center justify-center border border-gray-600">
                  <div className="text-center">
                    <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-1">
                      <span className="text-white text-xs">▶</span>
                    </div>
                    <span className="text-xs text-gray-300">{file.name}</span>
                  </div>
                </div>
              )}
              {file.type === 'pdf' && (
                <div className="w-full h-32 bg-gray-800 rounded-lg flex items-center justify-center border border-gray-600">
                  <FileText size={32} className="text-red-400" />
                  <span className="text-xs text-gray-300 ml-2">{file.name}</span>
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
      <div className="flex items-center justify-between pt-3 border-t border-gray-600 bg-black rounded-b-lg -m-4 p-4">
        <div className="flex items-center gap-4">
          {/* Combined Photo/Video Upload */}
          <input
            type="file"
            accept="image/*,video/*"
            multiple
            onChange={(e) => handleFileUpload(e.target.files, e.target.files?.[0]?.type.startsWith('image/') ? 'image' : 'video')}
            className="hidden"
            id="post-media"
          />
          <label htmlFor="post-media" className="cursor-pointer">
            <div className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors px-3 py-2 rounded-lg hover:bg-gray-800">
              <Camera size={20} />
              <span className="text-sm font-medium text-white">Photo/Video</span>
            </div>
          </label>

          {/* PDF Upload */}
          <input
            type="file"
            accept=".pdf"
            multiple
            onChange={(e) => handleFileUpload(e.target.files, 'pdf')}
            className="hidden"
            id="post-pdfs"
          />
          <label htmlFor="post-pdfs" className="cursor-pointer">
            <div className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors px-3 py-2 rounded-lg hover:bg-gray-800">
              <FileText size={20} />
              <span className="text-sm font-medium text-white">PDF</span>
            </div>
          </label>
        </div>
        
        <Button
          type="button"
          onClick={handleSubmit}
          disabled={!isButtonActive}
          className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
            isButtonActive 
              ? 'bg-blue-600 hover:bg-blue-700 text-white border border-blue-500 shadow-lg hover:shadow-xl transform hover:scale-105' 
              : 'bg-gray-700 text-gray-400 border border-gray-600 shadow-none cursor-not-allowed'
          }`}
        >
          Post
        </Button>
      </div>
    </div>
  );
};

export default PostCreator;
