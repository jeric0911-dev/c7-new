
const ContactsMockup = () => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 p-4 flex flex-col">
      {/* Header mockup */}
      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-purple-500/20">
        <div className="text-purple-400 text-sm">←</div>
        <div className="text-white text-sm font-semibold">Contacts</div>
      </div>
      {/* Search bar mockup */}
      <div className="bg-purple-900/30 rounded-lg p-3 mb-4">
        <div className="text-xs text-purple-200">Search contacts...</div>
      </div>
      {/* Contact cards mockup */}
      <div className="space-y-3 flex-1">
        <div className="bg-purple-900/30 rounded-lg p-3 flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-400 rounded-full"></div>
          <div className="flex-1">
            <div className="text-xs text-white font-semibold">Sarah Wilson</div>
            <div className="text-xs text-purple-200">Product Manager</div>
            <div className="text-xs text-purple-300">Connected at Tech Summit</div>
          </div>
        </div>
        <div className="bg-purple-900/30 rounded-lg p-3 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-400 rounded-full"></div>
          <div className="flex-1">
            <div className="text-xs text-white font-semibold">Alex Chen</div>
            <div className="text-xs text-purple-200">UX Designer</div>
            <div className="text-xs text-purple-300">Connected at Design Meetup</div>
          </div>
        </div>
        <div className="bg-purple-900/30 rounded-lg p-3 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-400 rounded-full"></div>
          <div className="flex-1">
            <div className="text-xs text-white font-semibold">Mike Rodriguez</div>
            <div className="text-xs text-purple-200">Software Engineer</div>
            <div className="text-xs text-purple-300">Connected at DevCon</div>
          </div>
        </div>
        <div className="bg-purple-900/30 rounded-lg p-3 flex items-center gap-3">
          <div className="w-10 h-10 bg-pink-400 rounded-full"></div>
          <div className="flex-1">
            <div className="text-xs text-white font-semibold">Emma Davis</div>
            <div className="text-xs text-purple-200">Marketing Director</div>
            <div className="text-xs text-purple-300">Connected at Growth Summit</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactsMockup;
