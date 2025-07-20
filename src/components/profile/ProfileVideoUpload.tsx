
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Video, Trash2, AlertCircle, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ProfileVideoUploadProps {
  profileVideo: File | null;
  profileVideoUrl: string | null;
  onVideoUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onVideoDelete: () => void;
}

const ProfileVideoUpload = ({ profileVideo, profileVideoUrl, onVideoUpload, onVideoDelete }: ProfileVideoUploadProps) => {
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const hasVideo = profileVideo || profileVideoUrl;
  const videoSrc = profileVideo ? URL.createObjectURL(profileVideo) : profileVideoUrl;

  const validateVideo = (file: File): boolean => {
    // Check file size (max 50MB)
    const maxSize = 50 * 1024 * 1024; // 50MB
    if (file.size > maxSize) {
      toast({
        title: "File Too Large",
        description: "Video must be smaller than 50MB. Please compress your video or choose a shorter one.",
        variant: "destructive"
      });
      return false;
    }

    // Check file type
    const allowedTypes = ['video/mp4', 'video/mov', 'video/avi', 'video/webm'];
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: "Invalid File Type",
        description: "Please upload an MP4, MOV, AVI, or WebM video file.",
        variant: "destructive"
      });
      return false;
    }

    return true;
  };

  const handleVideoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setIsUploading(true);

    try {
      // Validate the video file
      if (!validateVideo(file)) {
        setIsUploading(false);
        return;
      }

      // Check video duration (client-side check)
      const video = document.createElement('video');
      video.preload = 'metadata';

      video.onloadedmetadata = () => {
        const duration = video.duration;
        if (duration > 60) { // More than 60 seconds
          toast({
            title: "Video Too Long",
            description: "Please upload a video that is 1 minute or shorter.",
            variant: "destructive"
          });
          setIsUploading(false);
          return;
        }

        // If validation passes, proceed with upload
        onVideoUpload(event);
        setIsUploading(false);

        toast({
          title: "Video Uploaded Successfully!",
          description: `"${file.name}" has been selected for upload. Click "Update Profile" to save it.`,
        });
      };

      video.onerror = () => {
        toast({
          title: "Video Error",
          description: "Could not read the video file. Please try a different video.",
          variant: "destructive"
        });
        setIsUploading(false);
      };

      video.src = URL.createObjectURL(file);
    } catch (error) {
      console.error('Error handling video upload:', error);
      toast({
        title: "Upload Error",
        description: "An error occurred while processing the video. Please try again.",
        variant: "destructive"
      });
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Label htmlFor="profile-video" className="text-foreground">
        1 Min Video Introduction (Optional)
      </Label>
      <div className="flex flex-col items-center space-y-4">
        {hasVideo ? (
          <div className="w-full max-w-md">
            <video
              controls
              className="w-full rounded-lg border border-purple-500/30"
              src={videoSrc || undefined}
            />
            <div className="flex items-center gap-2 mt-2 text-center justify-center">
              <CheckCircle size={16} className="text-green-400" />
              <p className="text-sm text-muted-foreground">
                {profileVideo ? profileVideo.name : 'Current video'}
              </p>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-md h-48 border-2 border-dashed border-purple-500/30 rounded-lg flex flex-col items-center justify-center bg-secondary/10">
            <Video size={48} className="text-purple-400 mb-2" />
            <p className="text-muted-foreground text-center mb-2">Upload a 1-minute video</p>
            <p className="text-xs text-muted-foreground text-center">MP4, MOV, AVI up to 1 minute, max 50MB</p>
          </div>
        )}

        <input
          type="file"
          accept="video/mp4,video/mov,video/avi,video/webm"
          onChange={handleVideoUpload}
          className="hidden"
          id="profile-video"
          disabled={isUploading}
        />

        <div className="flex gap-2">
          <Label htmlFor="profile-video" className="text-center">
            <Button
              type="button"
              variant="outline"
              className="bg-secondary border-border text-secondary-foreground hover:bg-accent"
              asChild
              disabled={isUploading}
            >
              <span className="flex items-center gap-2 cursor-pointer">
                <Video size={16} />
                {isUploading ? 'Processing...' : (hasVideo ? 'Change Video' : 'Upload Video')}
              </span>
            </Button>
          </Label>

          {hasVideo && (
            <Button
              type="button"
              variant="outline"
              onClick={onVideoDelete}
              className="bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20"
              disabled={isUploading}
            >
              <Trash2 size={16} className="mr-2" />
              Delete
            </Button>
          )}
        </div>

        {uploadError && (
          <div className="flex items-center gap-2 text-red-400 text-sm">
            <AlertCircle size={16} />
            <span>{uploadError}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileVideoUpload;
