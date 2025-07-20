
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User, Camera, FileText, Mic, MicOff } from 'lucide-react';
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
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Check if browser supports speech recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        if (finalTranscript) {
          setPostContent(prev => prev + finalTranscript);
          if (!hasInteracted) {
            setHasInteracted(true);
          }
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
        toast({
          title: "Voice Recognition Error",
          description: "There was an issue with voice recognition. Please try again.",
          variant: "destructive"
        });
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [hasInteracted, toast]);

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
    if (!recognitionRef.current) {
      toast({
        title: "Voice Recognition Not Supported",
        description: "Your browser doesn't support voice recognition.",
        variant: "destructive"
      });
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
      toast({
        title: "Recording Stopped",
        description: "Voice recording has been processed.",
      });
    } else {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
        if (!hasInteracted) {
          setHasInteracted(true);
        }
        toast({
          title: "Recording Started",
          description: "Speak now to convert to text.",
        });
      } catch (error) {
        console.error('Error starting speech recognition:', error);
        toast({
          title: "Recording Error",
          description: "Could not start voice recording. Please try again.",
          variant: "destructive"
        });
      }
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
    <div className="bg-gradient-to-br from-dark-purple/40 via-purple-900/30 to-indigo-900/30 backdrop-blur-sm border border-light-purple/30 rounded-lg shadow-xl mb-6 p-4">
      <div className="flex items-center gap-3 mb-6">
        <Avatar className="w-10 h-10 border-2 border-light-purple/50">
          <AvatarImage src="" />
          <AvatarFallback className="bg-gradient-to-br from-dark-purple to-purple-700 text-white">
            <User size={16} />
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 max-w-md mx-auto">
          <Textarea
            value={postContent}
            onChange={handleTextChange}
            onFocus={handleTextFocus}
            placeholder="Create an event post"
            className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 resize-none bg-dark-purple/20 border border-light-purple/30 rounded-full px-4 py-2 text-white placeholder:text-purple-200 text-center text-sm placeholder:text-center min-h-[40px] max-h-[40px]"
          />
        </div>
        <button
          type="button"
          onClick={handleVoiceRecording}
          className={`transition-colors p-2 ${
            isRecording 
              ? 'text-red-400 hover:text-red-300' 
              : 'text-purple-300 hover:text-white'
          }`}
        >
          {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
        </button>
      </div>

      {/* Post Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-light-purple/30 bg-gradient-to-r from-dark-purple/20 to-purple-900/20 rounded-b-lg -m-4 p-4 mt-6">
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
            <div className="flex items-center gap-2 text-white hover:text-purple-200 transition-colors px-3 py-2 rounded-lg hover:bg-dark-purple/30 border border-light-purple/20">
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
            <div className="flex items-center gap-2 text-white hover:text-purple-200 transition-colors px-3 py-2 rounded-lg hover:bg-dark-purple/30 border border-light-purple/20">
              <FileText size={20} />
              <span className="text-sm font-medium text-white">PDF</span>
            </div>
          </label>
        </div>
        
        <Button
          variant="dark-purple"
          onClick={handleSubmit}
          disabled={!isButtonActive}
          className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
            isButtonActive 
              ? 'shadow-lg hover:shadow-xl transform hover:scale-105' 
              : 'opacity-50 cursor-not-allowed'
          }`}
        >
          Post
        </Button>
      </div>
    </div>
  );
};

export default PostCreator;
