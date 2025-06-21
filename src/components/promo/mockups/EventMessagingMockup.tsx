
const EventMessagingMockup = () => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 p-4 flex flex-col">
      {/* Header mockup */}
      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-purple-500/20">
        <div className="text-purple-400 text-sm">←</div>
        <div className="text-white text-sm font-semibold">Notifications</div>
      </div>
      {/* Notification items mockup */}
      <div className="space-y-3 flex-1">
        <div className="bg-purple-900/30 rounded-lg p-3 border-l-2 border-purple-400">
          <div className="text-xs text-purple-200 mb-1">New Message</div>
          <div className="text-xs text-white">Sarah sent you a message</div>
          <div className="text-xs text-purple-300 mt-1">2 min ago</div>
        </div>
        <div className="bg-purple-900/30 rounded-lg p-3 border-l-2 border-indigo-400">
          <div className="text-xs text-purple-200 mb-1">Event Update</div>
          <div className="text-xs text-white">Networking session starting in 15 min</div>
          <div className="text-xs text-purple-300 mt-1">5 min ago</div>
        </div>
        <div className="bg-purple-900/30 rounded-lg p-3 border-l-2 border-purple-400">
          <div className="text-xs text-purple-200 mb-1">Connection Request</div>
          <div className="text-xs text-white">John wants to connect</div>
          <div className="text-xs text-purple-300 mt-1">10 min ago</div>
        </div>
        <div className="bg-purple-900/30 rounded-lg p-3 border-l-2 border-green-400">
          <div className="text-xs text-purple-200 mb-1">Meetup Confirmed</div>
          <div className="text-xs text-white">Coffee meeting with Alex</div>
          <div className="text-xs text-purple-300 mt-1">15 min ago</div>
        </div>
      </div>
    </div>
  );
};

export default EventMessagingMockup;
