import { useState, useRef, useEffect, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNotesAndMedia } from '@/hooks/useNotesAndMedia';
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
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [savedMedia, setSavedMedia] = useState<SavedMedia[]>([]);
  const [isCapturing, setIsCapturing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const { saveContactData, getContactData } = useNotesAndMedia();

  // Load existing data when dialog opens - now with stable getContactData
  useEffect(() => {
    console.log('Dialog state changed:', { isOpen, contactId: contact?.id });
    if (isOpen && contact) {
      const existingData = getContactData(contact.id);
      console.log('Loading existing data:', existingData);
      
      if (existingData) {
        setNote(existingData.note);
        setSavedMedia(existingData.media);
        setIsEditingNote(!existingData.note.trim());
      } else {
        setNote('');
        setSavedMedia([]);
        setIsEditingNote(true);
      }
      setIsCapturing(false);
    } else if (!isOpen) {
      // Reset state when dialog closes
      setNote('');
      setSavedMedia([]);
      setIsEditingNote(false);
      setIsCapturing(false);
    }
  }, [isOpen, contact?.id, getContactData]);

  // Memoized handlers to prevent unnecessary re-renders
  const handleNoteChange = useCallback((newNote: string) => {
    console.log('Note updated:', newNote.length);
    setNote(newNote);
  }, []);

  const handleStartEdit = useCallback(() => {
    console.log('Start editing');
    setIsEditingNote(true);
  }, []);

  const handleFinishEdit = useCallback(() => {
    console.log('Finish editing');
    setIsEditingNote(false);
  }, []);

  const handleCancelEdit = useCallback(() => {
    console.log('Cancel editing');
    setIsEditingNote(false);
    if (contact) {
      const existingData = getContactData(contact.id);
      setNote(existingData?.note || '');
    }
  }, [contact, getContactData]);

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

    saveContactData(contact.id, note, savedMedia);

    toast({
      title: "Note Saved",
      description: `Private note and media saved for ${contact.name}`
    });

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
    setIsCapturing(false);
    onClose();
  };

  if (!contact) return null;

  console.log('Rendering dialog - stable:', { contactId: contact.id, noteLength: note.length, isEditingNote });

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
              onNoteChange={handleNoteChange}
              onStartEdit={handleStartEdit}
              onFinishEdit={handleFinishEdit}
              onCancelEdit={handleCancelEdit}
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
              onFileUpload={handleFileUpload}
              fileInputRef={fileInputRef}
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
        </DialogContent>
      </Dialog>

      <canvas ref={canvasRef} className="hidden" />
    </>
  );
};

export default NoteToSelfDialog;
