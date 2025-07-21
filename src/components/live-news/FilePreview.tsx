
import { PlayCircle } from 'lucide-react';

interface PostMedia {
  url: string;
  type: 'image' | 'video';
  name: string;
}

interface FilePreviewProps {
  files: PostMedia[];
}

const FilePreview = ({ files }: FilePreviewProps) => {
  if (files.length === 0) return null;

  return (
    <div className="px-4 pb-3">
      {files.map((file, index) => (
        <div key={index} className="mb-2 last:mb-0">
          {file.type === 'image' && (
            <img
              src={file.url}
              alt={`Post image ${index + 1}`}
              className="w-full rounded-lg border border-purple-500/30"
            />
          )}
          {file.type === 'video' && (
            <div className="relative w-full">
              <video
                src={file.url}
                controls
                className="w-full rounded-lg border border-purple-500/30"
                poster=""
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                {file.name}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FilePreview;
