
import { Label } from '@/components/ui/label';
import { Upload } from 'lucide-react';

interface EventImageUploadProps {
  headerImage: string | null;
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const EventImageUpload = ({ headerImage, onImageUpload }: EventImageUploadProps) => {
  return (
    <div className="space-y-4">
      <Label className="text-foreground">Header Image</Label>
      <div className="relative h-32 w-full border-2 border-dashed border-border rounded-lg overflow-hidden">
        {headerImage ? (
          <img src={headerImage} alt="Event header" className="w-full h-full object-cover" />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <div className="text-center">
              <Upload size={32} className="mx-auto mb-2" />
              <p>Upload header image</p>
            </div>
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={onImageUpload}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          id="header-image"
        />
      </div>
    </div>
  );
};

export default EventImageUpload;
