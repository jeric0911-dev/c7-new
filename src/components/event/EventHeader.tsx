
import { Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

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
  const navigate = useNavigate();

  const handleNewsClick = () => {
    navigate('/news');
  };

  return <>
      {/* Header Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <img src={headerImage} alt="Event Header" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 bg-zinc-950">
        {/* Event Title */}
        <div className="mb-6">
          <h1 className="text-xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">{title}</h1>
          <p className="text-gray-400 text-sm mb-4">{location}</p>
          
          {/* News Button */}
          <Button 
            variant="outline" 
            onClick={handleNewsClick}
            className="bg-transparent border-purple-400 text-purple-400 hover:bg-purple-950/20 rounded-full px-4 py-2 flex items-center gap-2"
          >
            <Newspaper size={16} />
            News
          </Button>
        </div>
      </div>
    </>;
};

export default EventHeader;
