
import { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Camera, Save, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Contact {
  id: string;
  name: string;
  profession: string;
  image?: string;
  mission?: string;
  eventTitle?: string;
  link?: string;
}

interface NoteToSelfDialogProps {
  isOpen: boolean;
  onClose: () => void;
  contact: Contact | null;
}

const NoteToSelfDialog = ({ isOpen, onClose, contact }: NoteToSelfDialogProps) => {
  const [note, setNote] = useState('');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const { toast } = useToast();

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCapturing(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      toast({
        title: "Camera Error",
        description: "Unable to access camera. Please check permissions.",
        variant: "destructive"
      });
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const context = canvas.getContext('2d');
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      if (context) {
        context.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL('image/png');
        setCapturedImage(imageData);
        setIsCapturing(false);
        
        // Stop camera stream
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
      }
    }
  };

  const handleSave = () => {
    if (!contact) return;
    
    // In a real app, this would save to a database
    // For now, we'll just show a toast and log the data
    console.log('Saving note for contact:', contact.id, {
      note,
      image: capturedImage,
      timestamp: new Date().toISOString()
    });

    toast({
      title: "Note Saved",
      description: `Private note saved for ${contact.name}`,
    });

    // Reset form and close
    setNote('');
    setCapturedImage(null);
    setIsCapturing(false);
    
    // Stop camera stream if active
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    onClose();
  };

  const handleClose = () => {
    // Stop camera stream if active
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    setNote('');
    setCapturedImage(null);
    setIsCapturing(false);
    onClose();
  };

  if (!contact) return null;

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="bg-gradient-to-b from-purple-950 to-indigo-950 border-purple-800/50 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white text-lg">
              Note to Self - {contact.name}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-300 mb-2 block">Private Note</label>
              <Textarea
                placeholder="Add your private note about this contact..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="bg-black/40 border-purple-500/30 text-white placeholder:text-gray-400 min-h-[100px]"
              />
            </div>

            {isCapturing && (
              <div className="space-y-3">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full rounded-lg"
                />
                <div className="flex gap-2 justify-center">
                  <Button
                    onClick={capturePhoto}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    Take Photo
                  </Button>
                  <Button
                    onClick={() => {
                      setIsCapturing(false);
                      if (streamRef.current) {
                        streamRef.current.getTracks().forEach(track => track.stop());
                        streamRef.current = null;
                      }
                    }}
                    variant="outline"
                    className="border-gray-500 text-gray-300 hover:bg-gray-800"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            {capturedImage && (
              <div className="space-y-2">
                <label className="text-sm text-gray-300">Captured Photo</label>
                <div className="relative">
                  <img
                    src={capturedImage}
                    alt="Captured note"
                    className="w-full rounded-lg max-h-48 object-cover"
                  />
                  <Button
                    onClick={() => setCapturedImage(null)}
                    size="sm"
                    variant="ghost"
                    className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white"
                  >
                    <X size={16} />
                  </Button>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              {!isCapturing && !capturedImage && (
                <Button
                  onClick={startCamera}
                  variant="outline"
                  className="flex-1 border-purple-500 text-purple-300 hover:bg-purple-800/30"
                >
                  <Camera size={16} className="mr-2" />
                  Take Photo
                </Button>
              )}
              
              <Button
                onClick={handleSave}
                className="flex-1 bg-green-600 hover:bg-green-700"
                disabled={!note.trim() && !capturedImage}
              >
                <Save size={16} className="mr-2" />
                Save Note
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <canvas ref={canvasRef} className="hidden" />
    </>
  );
};

export default NoteToSelfDialog;
