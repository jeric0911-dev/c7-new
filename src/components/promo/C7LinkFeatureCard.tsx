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
              {feature.title === "A.I Assisted Networking" ? (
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
