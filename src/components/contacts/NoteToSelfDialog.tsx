
import { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Camera, Save, X, Trash2, Edit } from 'lucide-react';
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

interface SavedMedia {
  id: string;
  type: 'image' | 'video';
  url: string;
  timestamp: string;
}

const NoteToSelfDialog = ({
  isOpen,
  onClose,
  contact
}: NoteToSelfDialogProps) => {
  const [note, setNote] = useState('');
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [savedMedia, setSavedMedia] = useState<SavedMedia[]>([]);
  const [isCapturing, setIsCapturing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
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
        
        const newMedia: SavedMedia = {
          id: Date.now().toString(),
          type: 'image',
          url: imageData,
          timestamp: new Date().toISOString()
        };
        
        setSavedMedia(prev => [...prev, newMedia]);
        setIsCapturing(false);

        // Stop camera stream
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

    // Reset form and close
    setNote('');
    setSavedMedia([]);
    setIsCapturing(false);
    setIsEditingNote(false);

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
    setSavedMedia([]);
    setIsCapturing(false);
    setIsEditingNote(false);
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
            {/* Note Section */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-gray-300">Private Note</label>
                {note && !isEditingNote && (
                  <Button
                    onClick={() => setIsEditingNote(true)}
                    size="sm"
                    variant="ghost"
                    className="text-gray-400 hover:text-gray-200"
                  >
                    <Edit size={14} />
                  </Button>
                )}
              </div>
              
              {isEditingNote || !note ? (
                <Textarea
                  placeholder="Add your private note about this contact..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="bg-black/40 border-purple-500/30 text-white placeholder:text-gray-400 min-h-[100px]"
                />
              ) : (
                <div className="bg-black/40 border border-purple-500/30 rounded-md p-3 text-white min-h-[100px]">
                  {note}
                </div>
              )}
              
              {isEditingNote && (
                <div className="flex gap-2 mt-2">
                  <Button
                    onClick={() => setIsEditingNote(false)}
                    size="sm"
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Done
                  </Button>
                  <Button
                    onClick={() => {
                      setIsEditingNote(false);
                      setNote('');
                    }}
                    size="sm"
                    variant="outline"
                    className="border-gray-500 text-gray-300 hover:bg-gray-800"
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>

            {/* Camera Capture Section */}
            {isCapturing && (
              <div className="space-y-3">
                <video ref={videoRef} autoPlay playsInline className="w-full rounded-lg" />
                <div className="flex gap-2 justify-center">
                  <Button onClick={capturePhoto} className="bg-purple-600 hover:bg-purple-700">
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

            {/* Saved Media Section */}
            {savedMedia.length > 0 && (
              <div className="space-y-2">
                <label className="text-sm text-gray-300">Saved Media</label>
                <div className="grid grid-cols-2 gap-2">
                  {savedMedia.map((media) => (
                    <div key={media.id} className="relative">
                      {media.type === 'image' ? (
                        <img
                          src={media.url}
                          alt="Saved media"
                          className="w-full h-24 object-cover rounded-lg"
                        />
                      ) : (
                        <video
                          src={media.url}
                          className="w-full h-24 object-cover rounded-lg"
                          controls
                        />
                      )}
                      <Button
                        onClick={() => deleteMedia(media.id)}
                        size="sm"
                        variant="ghost"
                        className="absolute top-1 right-1 bg-black/50 hover:bg-black/70 text-white p-1 h-6 w-6"
                      >
                        <X size={12} />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 pt-4">
              <div className="flex gap-2">
                {!isCapturing && (
                  <>
                    <Button
                      onClick={startCamera}
                      variant="outline"
                      className="flex-1 border-purple-500 text-purple-300 bg-violet-900 hover:bg-violet-800"
                    >
                      <Camera size={16} className="mr-2" />
                      Camera
                    </Button>
                    
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      variant="outline"
                      className="flex-1 border-blue-500 text-blue-300 bg-blue-900 hover:bg-blue-800"
                    >
                      Upload
                    </Button>
                  </>
                )}
              </div>
              
              <Button
                onClick={handleSave}
                className="w-full bg-green-600 hover:bg-green-700"
                disabled={!note.trim() && savedMedia.length === 0}
              >
                <Save size={16} className="mr-2" />
                Save Note & Media
              </Button>
            </div>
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
