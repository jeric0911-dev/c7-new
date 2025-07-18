
import { useEffect, useState } from 'react';
import { QrCode } from 'lucide-react';

interface ScannerViewfinderProps {
  isScanning: boolean;
  onScanComplete: (data: string) => void;
}

const ScannerViewfinder = ({ isScanning, onScanComplete }: ScannerViewfinderProps) => {
  const [scanLinePosition, setScanLinePosition] = useState(0);
  const [scanAttempts, setScanAttempts] = useState(0);

  useEffect(() => {
    if (!isScanning) {
      setScanLinePosition(0);
      setScanAttempts(0);
      return;
    }

    const interval = setInterval(() => {
      setScanLinePosition(prev => (prev + 1) % 100);
    }, 20);

    return () => clearInterval(interval);
  }, [isScanning]);

  // Simulate QR code detection after 3-5 seconds of scanning
  useEffect(() => {
    if (!isScanning) return;

    const detectionTimeout = setTimeout(() => {
      setScanAttempts(prev => prev + 1);

      // Simulate successful scan after 2-3 attempts
      if (scanAttempts >= 1) {
        // Simulate scanning a user profile URL
        const simulatedProfileUrl = `${window.location.origin}/profile/simulated-user-123`;
        onScanComplete(simulatedProfileUrl);
      }
    }, 3000 + Math.random() * 2000); // Random delay between 3-5 seconds

    return () => clearTimeout(detectionTimeout);
  }, [isScanning, scanAttempts, onScanComplete]);

  return (
    <div className="relative aspect-square bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden">
      {/* Camera Feed Simulation */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}></div>
        </div>

        {/* Center QR Code Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
            <QrCode size={48} className="text-white/20" />
          </div>
        </div>
      </div>

      {/* Scanning Overlay */}
      <div className="absolute inset-0">
        {/* Corner Brackets */}
        <div className="absolute top-8 left-8 w-8 h-8 border-l-4 border-t-4 border-blue-400 rounded-tl-lg"></div>
        <div className="absolute top-8 right-8 w-8 h-8 border-r-4 border-t-4 border-blue-400 rounded-tr-lg"></div>
        <div className="absolute bottom-8 left-8 w-8 h-8 border-l-4 border-b-4 border-blue-400 rounded-bl-lg"></div>
        <div className="absolute bottom-8 right-8 w-8 h-8 border-r-4 border-b-4 border-blue-400 rounded-br-lg"></div>

        {/* Scanning Frame */}
        <div className="absolute inset-8 border-2 border-dashed border-white/30 rounded-lg"></div>

        {/* Animated Scan Line */}
        {isScanning && (
          <div
            className="absolute left-8 right-8 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent shadow-lg shadow-blue-400/50 transition-all duration-75 ease-linear"
            style={{
              top: `${8 + (scanLinePosition / 100) * (100 - 16)}%`,
              boxShadow: '0 0 10px rgba(59, 130, 246, 0.8)'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-60"></div>
          </div>
        )}

        {/* Pulse Effect */}
        {isScanning && (
          <div className="absolute inset-8 border-2 border-blue-400/50 rounded-lg animate-pulse"></div>
        )}
      </div>

      {/* Status Indicator */}
      <div className="absolute top-4 left-4 right-4 flex justify-center">
        <div className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${isScanning
          ? 'bg-blue-500/20 text-blue-300 border border-blue-400/30'
          : 'bg-gray-700/50 text-gray-400 border border-gray-600/30'
          }`}>
          {isScanning ? (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              Scanning... {scanAttempts > 0 && `(Attempt ${scanAttempts})`}
            </div>
          ) : (
            'Ready to scan'
          )}
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 right-4 text-center">
        <p className="text-xs text-gray-400">
          {isScanning ? 'Hold steady and wait for detection' : 'Position QR code within the frame'}
        </p>
      </div>
    </div>
  );
};

export default ScannerViewfinder;
