
const QRScannerMockup = () => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 p-4 flex flex-col">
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
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 16h4.01M8 12h.01M12 8h.01M8 4h.01M4 8h.01M4 12h.01M4 16h.01" />
          </svg>
        </div>
        <h3 className="text-white text-lg font-semibold">QR Code Scanner</h3>
        <p className="text-gray-400 text-sm mt-1">Position QR code within frame</p>
      </div>

      {/* Scanner Viewfinder */}
      <div className="relative aspect-square bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl overflow-hidden mb-6 border border-gray-600/50">
        {/* Corner Brackets */}
        <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-blue-400 rounded-tl-lg"></div>
        <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-blue-400 rounded-tr-lg"></div>
        <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-blue-400 rounded-bl-lg"></div>
        <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-blue-400 rounded-br-lg"></div>

        {/* Mock QR Code */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 bg-white rounded-lg p-2 shadow-lg">
            <div className="w-full h-full bg-black rounded grid grid-cols-6 grid-rows-6 gap-px">
              {Array.from({ length: 36 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`${Math.random() > 0.5 ? 'bg-white' : 'bg-black'} rounded-sm`}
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
  );
};

export default QRScannerMockup;
