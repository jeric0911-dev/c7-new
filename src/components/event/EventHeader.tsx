
import { Newspaper, MessageSquare, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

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
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNewsClick = () => {
    navigate('/news');
  };

  const handleDirectMessage = () => {
    setIsMenuOpen(false);
    // Navigate to direct message page or handle direct message
    console.log('Opening direct message with admin');
  };

  return <>
      {/* Header Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <img src="/lovable-uploads/9359bb19-ba66-4b35-87d5-b965e5d9c566.png" alt="Event Header" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="px-6 py-6 bg-zinc-950">
        {/* Event Title with 3 dots */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-xl font-medium text-white">C7LInk User Beta Test Party</h1>
            <Popover open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2">
                  <MoreHorizontal size={20} />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-64 bg-zinc-900 border-gray-700 p-4" align="end">
                <div className="space-y-4">
                  <div className="text-white font-medium text-sm mb-3">Event Admin</div>
                  <div className="flex items-center gap-3 p-3 bg-zinc-800 rounded-lg">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-muted text-muted-foreground">
                        A
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="text-white font-medium">Admin</div>
                      <div className="text-gray-400 text-sm">Event Creator</div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-gray-400 hover:text-white p-2"
                      onClick={handleDirectMessage}
                    >
                      <MessageSquare size={20} />
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          <div className="flex items-center justify-between text-gray-400 text-sm mb-4">
            <p>North Plains, OR 97133</p>
            <p>Starts: July 4, 2025</p>
          </div>
          <div className="text-center mb-4">
            <p className="text-purple-300 text-lg font-medium">Contact us for an invite</p>
          </div>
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
