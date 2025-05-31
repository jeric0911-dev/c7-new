
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, ExternalLink, X, Check } from 'lucide-react';

interface ScanResultsProps {
  data: string;
  onClose: () => void;
}

const ScanResults = ({ data, onClose }: ScanResultsProps) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(data);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const openLink = () => {
    if (data.startsWith('http://') || data.startsWith('https://')) {
      window.open(data, '_blank');
    }
  };

  const isUrl = data.startsWith('http://') || data.startsWith('https://');

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end justify-center p-4">
      <Card className="w-full max-w-md bg-gray-800 border-gray-700 animate-in slide-in-from-bottom-4 duration-300">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Scan Result</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-gray-400 hover:text-white"
            >
              <X size={20} />
            </Button>
          </div>

          {/* Success Animation */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center animate-in zoom-in-50 duration-500">
              <Check size={32} className="text-green-400" />
            </div>
          </div>

          {/* Data Display */}
          <div className="mb-6">
            <p className="text-sm text-gray-400 mb-2">Scanned Data:</p>
            <div className="bg-gray-900/50 border border-gray-600 rounded-lg p-3">
              <p className="text-white text-sm break-all">{data}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={copyToClipboard}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              disabled={copied}
            >
              {copied ? (
                <div className="flex items-center gap-2">
                  <Check size={16} />
                  Copied!
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Copy size={16} />
                  Copy to Clipboard
                </div>
              )}
            </Button>

            {isUrl && (
              <Button
                onClick={openLink}
                variant="outline"
                className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                <div className="flex items-center gap-2">
                  <ExternalLink size={16} />
                  Open Link
                </div>
              </Button>
            )}

            <Button
              onClick={onClose}
              variant="ghost"
              className="w-full text-gray-400 hover:text-white hover:bg-gray-700/50"
            >
              Close
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ScanResults;
