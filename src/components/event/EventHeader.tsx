
import { Newspaper, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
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
          <h1 className="text-xl font-medium mb-2 text-white">{title}</h1>
          <div className="flex items-center justify-between text-gray-400 text-sm mb-4">
            <p>{location}</p>
            <p>Starts: June 10th at 5pm</p>
          </div>
        </div>

        {/* Admin Contact Section */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src="" />
              <AvatarFallback className="bg-muted text-muted-foreground">
                A
              </AvatarFallback>
            </Avatar>
            <span className="text-white font-medium">Admin</span>
          </div>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2">
            <MessageSquare size={20} />
          </Button>
        </div>
        
        {/* News Button - Centered */}
        <div className="flex justify-center">
          <Button 
            variant="outline" 
            onClick={handleNewsClick}
            className="bg-transparent border-purple-400 text-white hover:bg-purple-950/20 rounded-full px-6 py-2 flex items-center gap-2"
          >
            <Newspaper size={16} />
            News and Event Information
          </Button>
        </div>
      </div>
    </>;
};

export default EventHeader;
