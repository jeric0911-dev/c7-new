import { useState, useRef, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import NoteEditor from './NoteEditor';
import CameraCapture from './CameraCapture';
import MediaGrid from './MediaGrid';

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

interface SavedMedia {
  id: string;
  type: 'image' | 'video';
  url: string;
  timestamp: string;
}

const NoteToSelfDialog = ({ isOpen, onClose, contact }: NoteToSelfDialogProps) => {
  const [note, setNote] = useState('');
  const [isEditingNote, setIsEditingNote] = useState(true); // Start in editing mode for new notes
  const [savedMedia, setSavedMedia] = useState<SavedMedia[]>([]);
  const [isCapturing, setIsCapturing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Reset state when dialog opens/closes
  useEffect(() => {
    if (isOpen) {
      setNote('');
      setIsEditingNote(true); // Always start in editing mode for new notes
      setSavedMedia([]);
      setIsCapturing(false);
    }
  }, [isOpen]);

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
        
        const newMedia: SavedMedia = {
          id: Date.now().toString(),
          type: 'image',
          url: imageData,
          timestamp: new Date().toISOString()
        };
        
        setSavedMedia(prev => [...prev, newMedia]);
        setIsCapturing(false);

        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const isVideo = file.type.startsWith('video/');
    const isImage = file.type.startsWith('image/');
    
    if (!isVideo && !isImage) {
      toast({
        title: "Invalid File",
        description: "Please select an image or video file.",
        variant: "destructive"
      });
      return;
    }

    const url = URL.createObjectURL(file);
    const newMedia: SavedMedia = {
      id: Date.now().toString(),
      type: isVideo ? 'video' : 'image',
      url,
      timestamp: new Date().toISOString()
    };
    
    setSavedMedia(prev => [...prev, newMedia]);
  };

  const deleteMedia = (id: string) => {
    setSavedMedia(prev => prev.filter(media => media.id !== id));
  };

  const handleSave = () => {
    if (!contact) return;

    console.log('Saving note and media for contact:', contact.id, {
      note,
      media: savedMedia,
      timestamp: new Date().toISOString()
    });

    toast({
      title: "Note Saved",
      description: `Private note and media saved for ${contact.name}`
    });

    setNote('');
    setSavedMedia([]);
    setIsCapturing(false);
    setIsEditingNote(true); // Reset to editing mode for next time

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    onClose();
  };

  const handleClose = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setNote('');
    setSavedMedia([]);
    setIsCapturing(false);
    setIsEditingNote(true); // Reset for next time
    onClose();
  };

  if (!contact) return null;

  return (
    <>
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="bg-gradient-to-b from-purple-950 to-indigo-950 border-purple-800/50 text-white max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white text-lg">
              Note to Self - {contact.name}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <NoteEditor
              note={note}
              isEditingNote={isEditingNote}
              onNoteChange={setNote}
              onStartEdit={() => setIsEditingNote(true)}
              onFinishEdit={() => setIsEditingNote(false)}
              onCancelEdit={() => {
                setIsEditingNote(false);
                setNote('');
              }}
            />

            <CameraCapture
              videoRef={videoRef}
              canvasRef={canvasRef}
              isCapturing={isCapturing}
              onStartCamera={startCamera}
              onCapturePhoto={capturePhoto}
              onCancelCapture={() => {
                setIsCapturing(false);
                if (streamRef.current) {
                  streamRef.current.getTracks().forEach(track => track.stop());
                  streamRef.current = null;
                }
              }}
            />

            <MediaGrid
              savedMedia={savedMedia}
              onDeleteMedia={deleteMedia}
            />
            
            <Button
              onClick={handleSave}
              className="w-full bg-green-600 hover:bg-green-700"
              disabled={!note.trim() && savedMedia.length === 0}
            >
              <Save size={16} className="mr-2" />
              Save Note & Media
            </Button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </DialogContent>
      </Dialog>

      <canvas ref={canvasRef} className="hidden" />
    </>
  );
};

export default NoteToSelfDialog;
