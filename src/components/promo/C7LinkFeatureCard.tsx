
import { Smartphone } from 'lucide-react';
import QRScannerMockup from './mockups/QRScannerMockup';
import AINetworkingMockup from './mockups/AINetworkingMockup';
import EventMessagingMockup from './mockups/EventMessagingMockup';
import CalendarMockup from './mockups/CalendarMockup';
import NewsFeedMockup from './mockups/NewsFeedMockup';
import ContactsMockup from './mockups/ContactsMockup';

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
  const renderMockup = () => {
    switch (feature.title) {
      case "Empowering QR Code Scanner":
        return <QRScannerMockup />;
      case "A.I Assisted Networking":
        return <AINetworkingMockup />;
      case "Event Messaging Streamlined":
        return <EventMessagingMockup />;
      case "Integrated Calendar":
        return <CalendarMockup />;
      case "Easily Accessible News Feed":
        return <NewsFeedMockup />;
      case "Relevant Contacts Functionality":
        return <ContactsMockup />;
      default:
        return (
          <img 
            src={feature.screenshot} 
            alt={`${feature.title} mobile view`}
            className="w-full h-full object-cover"
          />
        );
    }
  };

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
              {renderMockup()}
            </div>
          </div>
          <Smartphone className="absolute -top-2 -right-2 text-purple-400" size={24} />
        </div>
      </div>
    </div>
  );
};

export default C7LinkFeatureCard;
