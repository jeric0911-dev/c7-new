
const NewsFeedMockup = () => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 p-4 flex flex-col">
      {/* Header mockup */}
      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-purple-500/20">
        <div className="text-purple-400 text-sm">←</div>
        <div className="text-white text-sm font-semibold">News & Updates</div>
      </div>
      {/* News posts mockup */}
      <div className="space-y-3 flex-1">
        <div className="bg-purple-900/30 rounded-lg p-3">
          <div className="text-xs text-purple-200 mb-1">Event Update</div>
          <div className="text-xs text-white mb-2">Welcome to Surge 2025! 🎉</div>
          <div className="w-full h-16 bg-purple-600/30 rounded mb-2"></div>
          <div className="text-xs text-purple-300">2 hours ago</div>
        </div>
        <div className="bg-purple-900/30 rounded-lg p-3">
          <div className="text-xs text-purple-200 mb-1">Schedule Change</div>
          <div className="text-xs text-white mb-2">Keynote moved to main auditorium</div>
          <div className="text-xs text-purple-300">4 hours ago</div>
        </div>
        <div className="bg-purple-900/30 rounded-lg p-3">
          <div className="text-xs text-purple-200 mb-1">Networking Event</div>
          <div className="text-xs text-white mb-2">Tonight's mixer at Sky Lounge</div>
          <div className="text-xs text-purple-300">6 hours ago</div>
        </div>
      </div>
    </div>
  );
};

export default NewsFeedMockup;
