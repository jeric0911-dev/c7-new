
import { useState, useRef, useEffect } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Play, Pause, Volume2, VolumeX, X } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

interface VideoPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  profession: string;
}

const VideoPlayerModal = ({ isOpen, onClose, profession }: VideoPlayerModalProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState([50]);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      if (!isMuted) {
        videoRef.current.volume = volume[0] / 100;
      }
    }
  }, [isMuted, volume]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (newVolume: number[]) => {
    setVolume(newVolume);
    if (newVolume[0] > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full bg-black/95 border-purple-500/30 p-0">
        <div className="relative">
          {/* Close Button */}
          <Button
            onClick={onClose}
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 z-10 bg-black/50 text-white hover:bg-black/70 rounded-full"
          >
            <X size={20} />
          </Button>

          {/* Video Container */}
          <div className="relative aspect-video bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 rounded-lg overflow-hidden">
            {/* Mock Video Content - In real app this would be an actual video element */}
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-24 h-24 bg-purple-600/30 rounded-full flex items-center justify-center mx-auto border-2 border-purple-400">
                  {isPlaying ? (
                    <Pause size={40} className="text-white" />
                  ) : (
                    <Play size={40} className="text-white ml-2" fill="currentColor" />
                  )}
                </div>
                <div className="text-white text-xl font-semibold">
                  {profession} Video
                </div>
                <div className="text-purple-200 text-sm">
                  Demo video content for {profession} professionals
                </div>
              </div>
            </div>

            {/* Video Controls */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={togglePlay}
                    className="text-white hover:bg-white/20 rounded-full"
                  >
                    {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                  </Button>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={toggleMute}
                      className="text-white hover:bg-white/20 rounded-full"
                    >
                      {isMuted || volume[0] === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                    </Button>
                    <div className="w-20">
                      <Slider
                        value={volume}
                        onValueChange={handleVolumeChange}
                        max={100}
                        step={1}
                        className="cursor-pointer"
                      />
                    </div>
                  </div>
                  
                  <div className="text-white text-sm">
                    0:00 / 2:30
                  </div>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-2">
                <div className="w-full bg-gray-600 rounded-full h-1">
                  <div 
                    className="bg-purple-500 h-1 rounded-full transition-all duration-300" 
                    style={{ width: isPlaying ? '33%' : '0%' }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Video Info */}
          <div className="p-6 bg-card/20 border-t border-purple-500/30">
            <h3 className="text-white font-semibold mb-2">{profession} Professional Network</h3>
            <p className="text-purple-200 text-sm">
              Connect with talented {profession.toLowerCase()} professionals in your area. 
              Discover their skills, projects, and opportunities for collaboration.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VideoPlayerModal;
