
import { useState, useRef, useCallback } from 'react';
import { useToast } from './use-toast';

interface SavedMedia {
  id: string;
  type: 'image' | 'video';
  url: string;
  timestamp: string;
}

export const useMediaCapture = () => {
  const [isCapturing, setIsCapturing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const startCamera = useCallback(async () => {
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
  }, [toast]);

  const capturePhoto = useCallback((onMediaAdd: (media: SavedMedia) => void) => {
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
        
        onMediaAdd(newMedia);
        setIsCapturing(false);

        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
      }
    }
  }, []);

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>, onMediaAdd: (media: SavedMedia) => void) => {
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
    
    onMediaAdd(newMedia);
  }, [toast]);

  const cancelCapture = useCallback(() => {
    setIsCapturing(false);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  }, []);

  const cleanup = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCapturing(false);
  }, []);

  return {
    isCapturing,
    videoRef,
    canvasRef,
    fileInputRef,
    startCamera,
    capturePhoto,
    handleFileUpload,
    cancelCapture,
    cleanup
  };
};
