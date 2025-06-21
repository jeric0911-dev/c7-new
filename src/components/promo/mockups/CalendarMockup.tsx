
const CalendarMockup = () => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 p-4 flex flex-col">
      {/* Header mockup */}
      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-purple-500/20">
        <div className="text-purple-400 text-sm">←</div>
        <div className="text-white text-sm font-semibold">Meetup Calendar</div>
      </div>
      {/* Week navigation mockup */}
      <div className="flex justify-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-purple-600 flex flex-col items-center justify-center">
          <span className="text-xs text-white">Mon</span>
          <span className="text-sm font-bold text-white">4</span>
        </div>
        <div className="w-12 h-12 rounded-full bg-gray-800 flex flex-col items-center justify-center">
          <span className="text-xs text-gray-300">Tue</span>
          <span className="text-sm font-bold text-gray-300">5</span>
        </div>
        <div className="w-12 h-12 rounded-full bg-gray-800 flex flex-col items-center justify-center">
          <span className="text-xs text-gray-300">Wed</span>
          <span className="text-sm font-bold text-gray-300">6</span>
        </div>
      </div>
      {/* Calendar grid mockup */}
      <div className="flex-1 space-y-2">
        <div className="grid grid-cols-2 text-xs">
          <div className="text-gray-400 p-2">2:00pm</div>
          <div className="p-2 flex items-center">
            <div className="w-6 h-6 bg-purple-400 rounded-full mr-2"></div>
            <span className="text-white text-xs">Sarah</span>
          </div>
        </div>
        <div className="grid grid-cols-2 text-xs">
          <div className="text-gray-400 p-2">3:30pm</div>
          <div className="p-2"></div>
        </div>
        <div className="grid grid-cols-2 text-xs">
          <div className="text-gray-400 p-2">5:00pm</div>
          <div className="p-2"></div>
        </div>
      </div>
    </div>
  );
};

export default CalendarMockup;
