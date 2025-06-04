
import { FileText, Download } from 'lucide-react';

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

  const downloadPdf = (file: PostFile) => {
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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
            <div 
              className="w-full h-32 bg-gradient-to-br from-red-900/30 to-purple-900/30 rounded-lg flex items-center justify-center border border-purple-500/30 cursor-pointer hover:bg-red-900/40 transition-colors"
              onClick={() => downloadPdf(file)}
            >
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <FileText size={32} className="text-red-400" />
                  <Download size={20} className="text-purple-400" />
                </div>
                <span className="text-xs text-purple-200">{file.name}</span>
                <p className="text-xs text-purple-300 mt-1">Click to download</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FilePreview;
