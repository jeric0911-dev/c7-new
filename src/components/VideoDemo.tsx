
import { useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Play, Pause, Volume2, VolumeX, X } from 'lucide-react';

interface VideoDemoProps {
  isOpen: boolean;
  onClose: () => void;
}

const VideoDemo = ({ isOpen, onClose }: VideoDemoProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    // In a real implementation, this would control the actual video playback
    console.log(isPlaying ? 'Pausing video' : 'Playing video');
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    console.log(isMuted ? 'Unmuting video' : 'Muting video');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full bg-black/90 border-purple-500/30 p-0">
        <div className="relative">
          {/* Video Container */}
          <div className="relative aspect-video bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 rounded-lg overflow-hidden">
            {/* Mock Video Content */}
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center mx-auto">
                  <Play size={40} className="text-white ml-2" />
                </div>
                <div className="text-white text-xl font-semibold">
                  C7Link App Demo
                </div>
                <div className="text-purple-200">
                  Experience the future of networking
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
                    className="text-white hover:bg-white/20"
                  >
                    {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleMute}
                    className="text-white hover:bg-white/20"
                  >
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                  </Button>
                  <div className="text-white text-sm">
                    0:00 / 2:30
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="text-white hover:bg-white/20"
                >
                  <X size={20} />
                </Button>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-2">
                <div className="w-full bg-gray-600 rounded-full h-1">
                  <div className="bg-purple-500 h-1 rounded-full w-1/3"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Demo Features List */}
          <div className="p-6 bg-card/20 border-t border-purple-500/30">
            <h3 className="text-white font-semibold mb-3">What you'll see in this demo:</h3>
            <ul className="space-y-2 text-purple-200 text-sm">
              <li>• AI-powered networking and smart matching</li>
              <li>• Seamless event messaging and notifications</li>
              <li>• Integrated calendar with meetup scheduling</li>
              <li>• Real-time news feed and updates</li>
              <li>• Smart contact management system</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VideoDemo;
