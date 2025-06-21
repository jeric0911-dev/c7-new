
const AINetworkingMockup = () => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 p-4 flex flex-col">
      {/* Event header mockup */}
      <div className="bg-purple-900/30 rounded-lg p-3 mb-4">
        <div className="text-xs text-purple-200 mb-1">Startup Founders Event</div>
        <div className="text-sm text-white font-semibold">Portland, OR</div>
      </div>
      {/* Action buttons mockup */}
      <div className="flex gap-2 mb-4">
        <div className="flex-1 bg-purple-600 text-white text-xs px-3 py-2 rounded text-center">CROWD</div>
        <div className="flex-1 bg-purple-900/50 border border-purple-500 text-white text-xs px-3 py-2 rounded text-center">A.I Match</div>
      </div>
      {/* Profile cards mockup */}
      <div className="space-y-3 flex-1">
        <div className="bg-purple-900/40 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-purple-400 rounded-full"></div>
            <div className="text-xs text-white">Jane Smith</div>
          </div>
          <div className="text-xs text-purple-200">Software Engineer</div>
        </div>
        <div className="bg-purple-900/40 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 bg-indigo-400 rounded-full"></div>
            <div className="text-xs text-white">Michael Johnson</div>
          </div>
          <div className="text-xs text-purple-200">Creative Director</div>
        </div>
      </div>
    </div>
  );
};

export default AINetworkingMockup;
