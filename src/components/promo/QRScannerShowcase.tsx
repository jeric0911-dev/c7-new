
import { QrCode, Scan } from 'lucide-react';
import { Button } from '@/components/ui/button';

const QRScannerShowcase = () => {
  console.log('QRScannerShowcase component rendering');
  
  return (
    <section className="w-full py-16 px-4 bg-gradient-to-br from-purple-950/50 via-indigo-950/50 to-slate-950/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text Content */}
          <div className="space-y-6 text-center lg:text-left">
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Empowering QR Code Scanner
              </span>
            </h2>
            <p className="text-xl text-purple-200 leading-relaxed max-w-lg">
              Scan Business Cards or LinkedIn QR Code to add to Contacts.
            </p>
            <div className="flex justify-center lg:justify-start">
              <Button
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg rounded-full flex items-center gap-3 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Scan size={24} />
                Try Scanner
              </Button>
            </div>
          </div>

          {/* Right side - QR Scanner Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative max-w-sm w-full">
              {/* Phone Frame with enhanced styling */}
              <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-3xl p-6 border border-purple-500/30 shadow-2xl backdrop-blur-sm">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-4 relative overflow-hidden">
                  {/* Status Bar */}
                  <div className="flex justify-between items-center mb-4 text-white text-sm">
                    <span className="font-medium">9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-2 bg-white/70 rounded-sm"></div>
                      <div className="w-6 h-2 bg-white/70 rounded-sm"></div>
                      <div className="w-6 h-2 bg-green-400 rounded-sm"></div>
                    </div>
                  </div>

                  {/* Header */}
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full mb-3 shadow-lg">
                      <QrCode size={32} className="text-white" />
                    </div>
                    <h3 className="text-white text-lg font-semibold">QR Code Scanner</h3>
                    <p className="text-gray-400 text-sm mt-1">Position QR code within frame</p>
                  </div>

                  {/* Scanner Viewfinder */}
                  <div className="relative aspect-square bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl overflow-hidden mb-6 border border-gray-600/50">
                    {/* Grid Pattern */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="w-full h-full" style={{
                        backgroundImage: `
                          linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                        `,
                        backgroundSize: '20px 20px'
                      }}></div>
                    </div>

                    {/* Corner Brackets */}
                    <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-blue-400 rounded-tl-lg"></div>
                    <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-blue-400 rounded-tr-lg"></div>
                    <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-blue-400 rounded-bl-lg"></div>
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-blue-400 rounded-br-lg"></div>

                    {/* Scanning Frame */}
                    <div className="absolute inset-6 border-2 border-dashed border-white/40 rounded-lg"></div>

                    {/* Mock QR Code */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 bg-white rounded-lg p-2 shadow-lg">
                        <div className="w-full h-full bg-black rounded grid grid-cols-8 grid-rows-8 gap-px">
                          {Array.from({ length: 64 }).map((_, i) => (
                            <div 
                              key={i} 
                              className={`${Math.random() > 0.6 ? 'bg-white' : 'bg-black'} rounded-sm`}
                            ></div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Animated Scan Line */}
                    <div className="absolute left-6 right-6 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-pulse shadow-lg shadow-blue-400/50" style={{ top: '50%' }}>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-60"></div>
                    </div>
                  </div>

                  {/* Status */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 border border-blue-400/30 rounded-full">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                      <span className="text-blue-300 text-sm font-medium">Scanning...</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-3xl blur-2xl -z-10 scale-110"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QRScannerShowcase;
