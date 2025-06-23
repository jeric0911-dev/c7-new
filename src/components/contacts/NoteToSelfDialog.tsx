
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNoteDialog } from '@/hooks/useNoteDialog';
import { useMediaCapture } from '@/hooks/useMediaCapture';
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

const NoteToSelfDialog = ({ isOpen, onClose, contact }: NoteToSelfDialogProps) => {
  const { toast } = useToast();
  
  const {
    note,
    isEditingNote,
    savedMedia,
    setSavedMedia,
    handleNoteChange,
    handleStartEdit,
    handleFinishEdit,
    handleCancelEdit,
    handleSave
  } = useNoteDialog(isOpen, contact);

  const {
    isCapturing,
    videoRef,
    canvasRef,
    fileInputRef,
    startCamera,
    capturePhoto,
    handleFileUpload,
    cancelCapture,
    cleanup
  } = useMediaCapture();

  const addMedia = (newMedia: any) => {
    setSavedMedia(prev => [...prev, newMedia]);
  };

  const deleteMedia = (id: string) => {
    setSavedMedia(prev => prev.filter(media => media.id !== id));
  };

  const handleSaveAndClose = () => {
    handleSave(() => {
      toast({
        title: "Note Saved",
        description: `Private note and media saved for ${contact?.name}`
      });
      cleanup();
      onClose();
    });
  };

  const handleClose = () => {
    cleanup();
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
              onCapturePhoto={() => capturePhoto(addMedia)}
              onCancelCapture={cancelCapture}
              onFileUpload={(event) => handleFileUpload(event, addMedia)}
              fileInputRef={fileInputRef}
            />

            <MediaGrid
              savedMedia={savedMedia}
              onDeleteMedia={deleteMedia}
            />
            
            <Button
              onClick={handleSaveAndClose}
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
