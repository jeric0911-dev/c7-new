
import { Users, Calendar, MessageSquare, Newspaper, UserCheck, QrCode } from 'lucide-react';
import C7LinkFeatureCard from './C7LinkFeatureCard';

const C7LinkFeaturesSection = () => {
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
      title: "Relevant Contacts Functionality",
      description: "Manage your professional network with smart contact organization and meaningful connection tracking.",
      screenshot: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=800&fit=crop"
    },
    {
      icon: <QrCode size={32} className="text-purple-400" />,
      title: "Empowering QR Code Scanner",
      description: "Scan Business Cards or LinkedIn QR Code to add to Contacts.",
      screenshot: ""
    }
  ];

  return (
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
            <C7LinkFeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default C7LinkFeaturesSection;
