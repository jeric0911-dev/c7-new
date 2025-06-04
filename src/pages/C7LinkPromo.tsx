
import { Button } from '@/components/ui/button';
import { ArrowRight, Smartphone, Users, Calendar, MessageSquare, Newspaper, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import C7LinkLogo from '@/components/C7LinkLogo';

const C7LinkPromo = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Users size={32} className="text-purple-400" />,
      title: "A.I Assisted Networking",
      description: "Smart AI algorithms help you find and connect with the right people at events, making networking effortless and meaningful.",
      screenshot: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=400&h=800&fit=crop"
    },
    {
      icon: <MessageSquare size={32} className="text-purple-400" />,
      title: "Event Messaging Streamlined",
      description: "Seamless communication platform that keeps all event-related conversations organized and accessible in real-time.",
      screenshot: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=800&fit=crop"
    },
    {
      icon: <Calendar size={32} className="text-purple-400" />,
      title: "Integrated Calendar",
      description: "Never miss important events or meetings with our smart calendar integration that syncs with your schedule.",
      screenshot: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=800&fit=crop"
    },
    {
      icon: <Newspaper size={32} className="text-purple-400" />,
      title: "Easily Accessible News Feed",
      description: "Stay updated with real-time event announcements, updates, and important information all in one place.",
      screenshot: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=800&fit=crop"
    },
    {
      icon: <UserCheck size={32} className="text-purple-400" />,
      title: "Relevant Contact Functionality",
      description: "Manage your professional network with smart contact organization and meaningful connection tracking.",
      screenshot: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=800&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <img 
                src="/lovable-uploads/4f4028be-dd8f-4fa1-a11c-635c51f719a7.png"
                alt="C7Link Logo"
                className="h-24 object-contain"
              />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Connect For Life
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-purple-200 mb-8 max-w-3xl mx-auto">
              The revolutionary webapp that transforms how you network, communicate, and stay connected at events. 
              Experience the future of professional networking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => navigate('/signup')}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg rounded-full flex items-center gap-2"
              >
                Get Started <ArrowRight size={20} />
              </Button>
              <Button 
                onClick={() => navigate('/')}
                variant="outline"
                className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-4 text-lg rounded-full"
              >
                Try Demo
              </Button>
            </div>
          </div>
        </div>
        
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Powerful Features
              </span>
            </h2>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto">
              C7Link combines cutting-edge technology with intuitive design to deliver 
              an unparalleled networking experience.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {features.map((feature, index) => (
              <div key={feature.title} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}>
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
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 rounded-2xl p-8 border border-purple-500/20">
              <div className="text-4xl font-bold text-purple-400 mb-2">10K+</div>
              <div className="text-purple-200">Active Users</div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 rounded-2xl p-8 border border-purple-500/20">
              <div className="text-4xl font-bold text-purple-400 mb-2">500+</div>
              <div className="text-purple-200">Events Hosted</div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 rounded-2xl p-8 border border-purple-500/20">
              <div className="text-4xl font-bold text-purple-400 mb-2">50K+</div>
              <div className="text-purple-200">Connections Made</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-r from-purple-900/50 to-indigo-900/50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Networking?
          </h2>
          <p className="text-xl text-purple-200 mb-8">
            Join thousands of professionals who are already connecting for life with C7Link.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => navigate('/signup')}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg rounded-full flex items-center gap-2"
            >
              Start Your Journey <ArrowRight size={20} />
            </Button>
            <Button 
              onClick={() => navigate('/event')}
              variant="outline"
              className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-4 text-lg rounded-full"
            >
              Explore Features
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <C7LinkLogo size="sm" />
              <span className="text-purple-200">Connect For Life</span>
            </div>
            <div className="text-purple-300 text-sm">
              © 2025 C7Link. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default C7LinkPromo;
