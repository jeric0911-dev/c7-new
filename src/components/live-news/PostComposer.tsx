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
}

const PostComposer = ({ onCreatePost, onCancel }: PostComposerProps) => {
  const [content, setContent] = useState('');
  const [files, setFiles] = useState<PostFile[]>([]);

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
    }
  };

  return (
    <div className="bg-gradient-to-br from-purple-900/30 via-indigo-900/30 to-slate-900/30 backdrop-blur-sm rounded-lg border border-purple-500/20 shadow-xl p-4 mb-6">
      <Textarea 
        placeholder="What's happening?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="bg-black/20 border-purple-500/30 text-white placeholder-purple-300 mb-4 min-h-[100px]"
      />
      
      {/* File Upload Options */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {/* Image Upload */}
          <label className="cursor-pointer p-2 rounded-full bg-purple-600/20 hover:bg-purple-600/40 transition-colors">
            <ImageIcon size={20} className="text-purple-400" />
            <input 
              type="file" 
              accept="image/*" 
              multiple 
              className="hidden" 
              onChange={(e) => handleFileUpload(e, 'image')}
            />
          </label>

          {/* Video Upload */}
          <label className="cursor-pointer p-2 rounded-full bg-purple-600/20 hover:bg-purple-600/40 transition-colors">
            <Video size={20} className="text-purple-400" />
            <input 
              type="file" 
              accept="video/*" 
              multiple 
              className="hidden" 
              onChange={(e) => handleFileUpload(e, 'video')}
            />
          </label>

          {/* PDF Upload */}
          <label className="cursor-pointer p-2 rounded-full bg-purple-600/20 hover:bg-purple-600/40 transition-colors">
            <FileText size={20} className="text-purple-400" />
            <input 
              type="file" 
              accept=".pdf" 
              multiple 
              className="hidden" 
              onChange={(e) => handleFileUpload(e, 'pdf')}
            />
          </label>
        </div>

        <div className="flex gap-2">
          <Button 
            variant="ghost" 
            onClick={onCancel}
            className="text-purple-300 hover:text-white hover:bg-purple-600/30"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit}
            disabled={!content.trim()}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            <Send size={16} className="mr-2" />
            Post
          </Button>
        </div>
      </div>

      {/* File Previews */}
      {files.length > 0 && (
        <div className="mt-4 pt-4 border-t border-purple-500/20">
          <p className="text-purple-300 text-sm mb-2">Attached files:</p>
          <div className="flex flex-wrap gap-2">
            {files.map((file, index) => (
              <div key={index} className="bg-purple-600/20 rounded px-3 py-1 text-sm text-purple-200">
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