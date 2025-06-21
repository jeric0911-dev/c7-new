import { Smartphone } from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  screenshot: string;
}

interface C7LinkFeatureCardProps {
  feature: Feature;
  index: number;
}

const C7LinkFeatureCard = ({ feature, index }: C7LinkFeatureCardProps) => {
  return (
    <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}>
      <div className="flex-1">
        <div className="flex items-center gap-4 mb-4">
          {feature.icon}
          <h3 className="text-2xl font-bold text-white">{feature.title}</h3>
        </div>
        <p className="text-purple-200 text-lg leading-relaxed">
          {feature.description}
        </p>
      </div>
      <div className="flex-shrink-0">
        <div className="relative">
          <div className="w-64 h-[480px] bg-gradient-to-br from-purple-900/50 to-indigo-900/50 rounded-3xl p-4 border border-purple-500/30">
            <div className="w-full h-full bg-black/50 rounded-2xl overflow-hidden">
              {feature.title === "Empowering QR Code Scanner" ? (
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
              ) : feature.title === "A.I Assisted Networking" ? (
                // ... keep existing code (A.I Assisted Networking mockup)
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
              ) : feature.title === "Event Messaging Streamlined" ? (
                // ... keep existing code (Event Messaging mockup)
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
              ) : feature.title === "Integrated Calendar" ? (
                // ... keep existing code (Integrated Calendar mockup)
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
              ) : feature.title === "Easily Accessible News Feed" ? (
                // ... keep existing code (News Feed mockup)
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
              ) : feature.title === "Relevant Contacts Functionality" ? (
                // ... keep existing code (Contacts mockup)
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
              ) : (
                <img 
                  src={feature.screenshot} 
                  alt={`${feature.title} mobile view`}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>
          <Smartphone className="absolute -top-2 -right-2 text-purple-400" size={24} />
        </div>
      </div>
    </div>
  );
};

export default C7LinkFeatureCard;
