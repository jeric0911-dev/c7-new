
import { Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EventHeaderProps {
  title: string;
  location: string;
  headerImage: string;
}

const EventHeader = ({ title, location, headerImage }: EventHeaderProps) => {
  return (
    <>
      {/* Header Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <img src={headerImage} alt="Event Header" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 bg-zinc-950">
        {/* Event Title */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">{title}</h1>
            <p className="text-gray-400 text-lg">{location}</p>
          </div>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2">
            <Newspaper size={20} />
          </Button>
        </div>
      </div>
    </>
  );
};

export default EventHeader;
