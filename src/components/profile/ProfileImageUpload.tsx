
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Upload, User } from 'lucide-react';

interface ProfileImageUploadProps {
  profileImage: string | null;
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onImageClick: () => void;
}

const ProfileImageUpload = ({ profileImage, onImageUpload, onImageClick }: ProfileImageUploadProps) => {
  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative">
        <Avatar 
          className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 cursor-pointer"
          onClick={() => profileImage && onImageClick()}
        >
          <AvatarImage src={profileImage || undefined} className="object-cover" />
          <AvatarFallback className="bg-muted text-muted-foreground">
            <User size={64} />
          </AvatarFallback>
        </Avatar>
        <input 
          type="file" 
          accept="image/*" 
          onChange={onImageUpload} 
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
          id="profile-image" 
        />
      </div>
      <Label htmlFor="profile-image" className="text-center">
        <Button type="button" variant="outline" className="bg-secondary border-border text-secondary-foreground hover:bg-accent" asChild>
          <span className="flex items-center gap-2 cursor-pointer">
            <Upload size={16} />
            Upload Photo
          </span>
        </Button>
      </Label>
    </div>
  );
};

export default ProfileImageUpload;
