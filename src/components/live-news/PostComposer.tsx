import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { FileText, Video, ImageIcon, Send } from 'lucide-react';

interface PostFile {
  url: string;
  type: 'image' | 'video' | 'pdf';
  name: string;
}

interface PostComposerProps {
  onCreatePost: (content: string, files: PostFile[]) => void;
  onCancel: () => void;
  isAlwaysVisible?: boolean;
}

const PostComposer = ({ onCreatePost, onCancel, isAlwaysVisible = false }: PostComposerProps) => {
  const [content, setContent] = useState('');
  const [files, setFiles] = useState<PostFile[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>, fileType: 'image' | 'video' | 'pdf') => {
    const selectedFiles = event.target.files;
    if (!selectedFiles) return;

    Array.from(selectedFiles).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setFiles(prev => [...prev, {
          url: result,
          type: fileType,
          name: file.name
        }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = () => {
    if (content.trim()) {
      onCreatePost(content, files);
      setContent('');
      setFiles([]);
      if (isAlwaysVisible) {
        setIsExpanded(false);
      }
    }
  };

  const handleTextareaFocus = () => {
    if (isAlwaysVisible) {
      setIsExpanded(true);
    }
  };

  return (
    <div className="bg-gradient-to-br from-purple-900/30 via-indigo-900/30 to-slate-900/30 backdrop-blur-sm rounded-lg border border-purple-500/20 shadow-xl p-3 sm:p-4 mb-4">
      {/* Main Input Area */}
      <div className="flex gap-3 mb-3">
        {/* Avatar placeholder for mobile Facebook-style */}
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-purple-600 flex-shrink-0 flex items-center justify-center">
          <span className="text-white text-xs sm:text-sm font-semibold">A</span>
        </div>
        
        {/* Input Area */}
        <div className="flex-1">
          <Textarea 
            placeholder={isAlwaysVisible ? "What's on your mind?" : "What's happening?"}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={handleTextareaFocus}
            className="bg-black/20 border-purple-500/30 text-white placeholder-purple-300 resize-none text-sm sm:text-base"
            style={{ minHeight: isAlwaysVisible && !isExpanded ? '40px' : '80px' }}
          />
        </div>
      </div>
      
      {/* Upload Options Row - Always visible in Facebook style */}
      <div className="flex items-center justify-between border-t border-purple-500/20 pt-3">
        <div className="flex gap-1 sm:gap-2">
          {/* Image Upload */}
          <label className="cursor-pointer p-2 sm:p-3 rounded-lg hover:bg-purple-600/20 transition-colors flex items-center gap-1 sm:gap-2">
            <ImageIcon size={16} className="text-purple-400" />
            <span className="text-purple-300 text-xs sm:text-sm hidden sm:inline">Photo</span>
            <input 
              type="file" 
              accept="image/*" 
              multiple 
              className="hidden" 
              onChange={(e) => handleFileUpload(e, 'image')}
            />
          </label>

          {/* Video Upload */}
          <label className="cursor-pointer p-2 sm:p-3 rounded-lg hover:bg-purple-600/20 transition-colors flex items-center gap-1 sm:gap-2">
            <Video size={16} className="text-purple-400" />
            <span className="text-purple-300 text-xs sm:text-sm hidden sm:inline">Video</span>
            <input 
              type="file" 
              accept="video/*" 
              multiple 
              className="hidden" 
              onChange={(e) => handleFileUpload(e, 'video')}
            />
          </label>

          {/* PDF Upload */}
          <label className="cursor-pointer p-2 sm:p-3 rounded-lg hover:bg-purple-600/20 transition-colors flex items-center gap-1 sm:gap-2">
            <FileText size={16} className="text-purple-400" />
            <span className="text-purple-300 text-xs sm:text-sm hidden sm:inline">PDF</span>
            <input 
              type="file" 
              accept=".pdf" 
              multiple 
              className="hidden" 
              onChange={(e) => handleFileUpload(e, 'pdf')}
            />
          </label>
        </div>

        {/* Action Buttons */}
        {(isExpanded || !isAlwaysVisible || content.trim()) && (
          <div className="flex gap-2">
            {!isAlwaysVisible && (
              <Button 
                variant="ghost" 
                onClick={onCancel}
                className="text-purple-300 hover:text-white hover:bg-purple-600/30 text-xs sm:text-sm px-2 sm:px-3"
              >
                Cancel
              </Button>
            )}
            <Button 
              onClick={handleSubmit}
              disabled={!content.trim()}
              className="bg-purple-600 hover:bg-purple-700 text-white text-xs sm:text-sm px-3 sm:px-4"
              size="sm"
            >
              <Send size={14} className="mr-1 sm:mr-2" />
              Post
            </Button>
          </div>
        )}
      </div>

      {/* File Previews */}
      {files.length > 0 && (
        <div className="mt-3 pt-3 border-t border-purple-500/20">
          <p className="text-purple-300 text-xs sm:text-sm mb-2">Attached files:</p>
          <div className="flex flex-wrap gap-2">
            {files.map((file, index) => (
              <div key={index} className="bg-purple-600/20 rounded px-2 py-1 text-xs sm:text-sm text-purple-200">
                {file.name}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PostComposer;