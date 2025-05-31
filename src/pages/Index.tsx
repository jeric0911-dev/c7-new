import { useState, useEffect } from 'react';
import { QrCode, ScanLine, Flashlight, FlashlightOff, RotateCcw, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import ScannerViewfinder from '@/components/ScannerViewfinder';
import ScanResults from '@/components/ScanResults';

const Index = () => {
  const navigate = useNavigate();
  const [isScanning, setIsScanning] = useState(false);
  const [flashlight, setFlashlight] = useState(false);
  const [scannedData, setScannedData] = useState<string | null>(null);
  const [scanHistory, setScanHistory] = useState<Array<{id: string, data: string, timestamp: Date}>>([]);

  const startScanning = () => {
    setIsScanning(true);
    setScannedData(null);
    
    // Simulate QR code detection after 3 seconds
    setTimeout(() => {
      const mockData = "https://example.com/scanned-qr-code";
      setScannedData(mockData);
      setIsScanning(false);
      
      // Add to history
      const newScan = {
        id: Date.now().toString(),
        data: mockData,
        timestamp: new Date()
      };
      setScanHistory(prev => [newScan, ...prev.slice(0, 9)]); // Keep last 10 scans
    }, 3000);
  };

  const stopScanning = () => {
    setIsScanning(false);
  };

  const toggleFlashlight = () => {
    setFlashlight(!flashlight);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white overflow-hidden">
      {/* Header */}
      <div className="relative z-10 p-6 pb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center justify-center flex-1">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg">
              <QrCode size={32} className="text-white" />
            </div>
          </div>
          <Button
            variant="ghost"
            onClick={() => navigate('/profile')}
            className="text-gray-400 hover:text-white p-2"
          >
            <User size={24} />
          </Button>
        </div>
        <h1 className="text-2xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          C7Llnk
        </h1>
        <p className="text-gray-400 text-center text-sm mt-1">
          Scan any QR code instantly
        </p>
      </div>

      {/* Main Scanner Area */}
      <div className="px-4 pb-6">
        <Card className="bg-gray-800/50 border-gray-700 backdrop-blur-sm overflow-hidden">
          <ScannerViewfinder 
            isScanning={isScanning}
            onScanComplete={(data) => {
              setScannedData(data);
              setIsScanning(false);
            }}
          />
        </Card>

        {/* Controls */}
        <div className="flex justify-center items-center gap-4 mt-6">
          <Button
            variant="outline"
            size="lg"
            onClick={toggleFlashlight}
            className={`rounded-full p-4 border-2 transition-all duration-300 ${
              flashlight 
                ? 'bg-yellow-500/20 border-yellow-400 text-yellow-400 shadow-lg shadow-yellow-500/20' 
                : 'bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700/50'
            }`}
          >
            {flashlight ? <Flashlight size={24} /> : <FlashlightOff size={24} />}
          </Button>

          <Button
            onClick={isScanning ? stopScanning : startScanning}
            size="lg"
            className={`rounded-full px-8 py-4 text-lg font-semibold transition-all duration-300 transform ${
              isScanning
                ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/30 scale-105'
                : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg shadow-blue-500/30'
            }`}
          >
            {isScanning ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Stop Scan
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <ScanLine size={20} />
                Start Scan
              </div>
            )}
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              setScannedData(null);
              setIsScanning(false);
            }}
            className="rounded-full p-4 bg-gray-800/50 border-gray-600 text-gray-300 hover:bg-gray-700/50 border-2 transition-all duration-300"
          >
            <RotateCcw size={24} />
          </Button>
        </div>

        {/* Scan Results */}
        {scannedData && (
          <ScanResults data={scannedData} onClose={() => setScannedData(null)} />
        )}

        {/* Recent Scans */}
        {scanHistory.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4 text-gray-300">Recent Scans</h3>
            <div className="space-y-2">
              {scanHistory.slice(0, 3).map((scan) => (
                <Card key={scan.id} className="bg-gray-800/30 border-gray-700 p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white truncate">{scan.data}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {scan.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                    <QrCode size={16} className="text-gray-400 ml-2 flex-shrink-0" />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Index;
