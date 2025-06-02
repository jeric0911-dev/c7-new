
import { Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
interface EventHeaderProps {
  title: string;
  location: string;
  headerImage: string;
}
const EventHeader = ({
  title,
  location,
  headerImage
}: EventHeaderProps) => {
  return <>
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
            <p className="text-gray-400 text-lg mb-4">{location}</p>
            
            {/* New Button */}
            <Button 
              variant="outline" 
              className="bg-transparent border-purple-400 text-purple-400 hover:bg-purple-950/20 rounded-full px-4 py-2 mb-3"
            >
              New
            </Button>
            
            {/* Start Date */}
            <p className="text-gray-300 text-sm">Start Date: March 15, 2025</p>
          </div>
          
        </div>
      </div>
    </>;
};
export default EventHeader;
