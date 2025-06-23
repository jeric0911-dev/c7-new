
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Camera } from 'lucide-react';

interface CameraCaptureProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  canvasRef: React.RefObject<HTMLCanvasElement>;
  isCapturing: boolean;
  onStartCamera: () => void;
  onCapturePhoto: () => void;
  onCancelCapture: () => void;
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  fileInputRef: React.RefObject<HTMLInputElement>;
}

const CameraCapture = ({
  videoRef,
  isCapturing,
  onStartCamera,
  onCapturePhoto,
  onCancelCapture,
  onFileUpload,
  fileInputRef
}: CameraCaptureProps) => {
  return (
    <>
      {isCapturing && (
        <div className="space-y-3">
          <video ref={videoRef} autoPlay playsInline className="w-full rounded-lg" />
          <div className="flex gap-2 justify-center">
            <Button onClick={onCapturePhoto} className="bg-purple-600 hover:bg-purple-700">
              Take Photo
            </Button>
            <Button
              onClick={onCancelCapture}
              variant="outline"
              className="border-gray-500 text-gray-300 hover:bg-gray-800"
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {!isCapturing && (
        <div className="flex gap-2">
          <Button
            onClick={onStartCamera}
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
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        onChange={onFileUpload}
        className="hidden"
      />
    </>
  );
};

export default CameraCapture;
