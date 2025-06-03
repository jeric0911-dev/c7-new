
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Video } from 'lucide-react';

interface ProfileVideoUploadProps {
  profileVideo: File | null;
  onVideoUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const ProfileVideoUpload = ({ profileVideo, onVideoUpload }: ProfileVideoUploadProps) => {
  return (
    <div className="space-y-2">
      <Label htmlFor="profile-video" className="text-foreground">
        1 Min Video Introduction (Optional)
      </Label>
      <div className="flex flex-col items-center space-y-4">
        {profileVideo ? (
          <div className="w-full max-w-md">
            <video 
              controls 
              className="w-full rounded-lg border border-purple-500/30"
              src={URL.createObjectURL(profileVideo)}
            />
            <p className="text-sm text-muted-foreground mt-2 text-center">
              {profileVideo.name}
            </p>
          </div>
        ) : (
          <div className="w-full max-w-md h-48 border-2 border-dashed border-purple-500/30 rounded-lg flex flex-col items-center justify-center bg-secondary/10">
            <Video size={48} className="text-purple-400 mb-2" />
            <p className="text-muted-foreground text-center mb-2">Upload a 1-minute video</p>
            <p className="text-xs text-muted-foreground text-center">MP4, MOV, AVI up to 1 minute</p>
          </div>
        )}
        
        <input 
          type="file" 
          accept="video/*" 
          onChange={onVideoUpload} 
          className="hidden" 
          id="profile-video" 
        />
        
        <Label htmlFor="profile-video" className="text-center">
          <Button type="button" variant="outline" className="bg-secondary border-border text-secondary-foreground hover:bg-accent" asChild>
            <span className="flex items-center gap-2 cursor-pointer">
              <Video size={16} />
              {profileVideo ? 'Change Video' : 'Upload Video'}
            </span>
          </Button>
        </Label>
      </div>
    </div>
  );
};

export default ProfileVideoUpload;
