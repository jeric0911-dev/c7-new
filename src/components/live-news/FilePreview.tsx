
import { FileText } from 'lucide-react';

interface PostFile {
  url: string;
  type: 'image' | 'video' | 'pdf';
  name: string;
}

interface FilePreviewProps {
  files: PostFile[];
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
  );
};

export default FilePreview;
