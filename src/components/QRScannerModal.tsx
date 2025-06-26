
import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import ScannerViewfinder from '@/components/ScannerViewfinder';

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QRScannerModal = ({ isOpen, onClose }: QRScannerModalProps) => {
  const [isScanning, setIsScanning] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  if (!isOpen) return null;

  const handleScanComplete = (data: string) => {
    setIsScanning(false);
    
    // Simulate adding contact
    toast({
      title: "Contact Added",
      description: "New contact has been added to your contacts list."
    });
    
    console.log('Scanned data:', data);
  };

  const startScanning = () => {
    setIsScanning(true);
  };

  const stopScanning = () => {
    setIsScanning(false);
  };

  // Generate user's unique profile QR code URL using their user ID
  const userProfileUrl = `${window.location.origin}/profile/${user?.id || 'anonymous'}`;
  const userQRCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(userProfileUrl)}`;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">QR Scanner</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-400 hover:text-white p-2"
          >
            <X size={20} />
          </Button>
        </div>

        {/* Scanner Section */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-white mb-4">Scan QR Code</h3>
          <div className="mb-4">
            <ScannerViewfinder 
              isScanning={isScanning}
              onScanComplete={handleScanComplete}
            />
          </div>
          <div className="flex gap-2 justify-center">
            <Button
              onClick={isScanning ? stopScanning : startScanning}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                isScanning
                  ? 'bg-red-500 hover:bg-red-600 text-white'
                  : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white'
              }`}
            >
              {isScanning ? 'Stop Scanning' : 'Start Scanning'}
            </Button>
          </div>
        </div>

        {/* User's Unique Profile QR Code Section */}
        <div className="border-t border-gray-700 pt-6">
          <h3 className="text-lg font-medium text-white mb-4 text-center">Your Unique Profile QR Code</h3>
          <div className="flex justify-center mb-4">
            <div className="bg-white p-4 rounded-lg">
              <img 
                src={userQRCodeUrl} 
                alt="Your Unique Profile QR Code" 
                className="w-48 h-48"
              />
            </div>
          </div>
          <p className="text-sm text-gray-400 text-center mb-2">
            Others can scan this code to view your profile
          </p>
          <p className="text-xs text-gray-500 text-center">
            Profile ID: {user?.id || 'Not logged in'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default QRScannerModal;
