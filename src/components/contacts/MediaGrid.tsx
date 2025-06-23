
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface SavedMedia {
  id: string;
  type: 'image' | 'video';
  url: string;
  timestamp: string;
}

interface MediaGridProps {
  savedMedia: SavedMedia[];
  onDeleteMedia: (id: string) => void;
}

const MediaGrid = ({ savedMedia, onDeleteMedia }: MediaGridProps) => {
  if (savedMedia.length === 0) return null;

  return (
    <div className="space-y-2">
      <label className="text-sm text-gray-300">Saved Media</label>
      <div className="grid grid-cols-2 gap-2">
        {savedMedia.map((media) => (
          <div key={media.id} className="relative">
            {media.type === 'image' ? (
              <img
                src={media.url}
                alt="Saved media"
                className="w-full h-24 object-cover rounded-lg"
              />
            ) : (
              <video
                src={media.url}
                className="w-full h-24 object-cover rounded-lg"
                controls
              />
            )}
            <Button
              onClick={() => onDeleteMedia(media.id)}
              size="sm"
              variant="ghost"
              className="absolute top-1 right-1 bg-black/50 hover:bg-black/70 text-white p-1 h-6 w-6"
            >
              <X size={12} />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaGrid;
