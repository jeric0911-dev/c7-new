
import { MessageSquare, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';

const EventPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Header Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=300&fit=crop" 
          alt="Event Header" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* Event Title */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Surge 2025</h1>
          <p className="text-gray-400 text-lg">Portland, OR</p>
        </div>

        {/* Admin Profile and Contact */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src="" />
              <AvatarFallback className="bg-gray-700 text-white">
                A
              </AvatarFallback>
            </Avatar>
            <span className="text-white font-medium">Admin</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white p-2"
          >
            <MessageSquare size={20} />
          </Button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button 
            variant="outline"
            className="flex-1 bg-transparent border-2 border-blue-500 text-blue-400 hover:bg-blue-500/10 py-4 text-lg font-semibold"
          >
            CROWD
          </Button>
          
          <Button 
            variant="outline"
            className="flex-1 bg-transparent border-2 border-green-500 text-green-400 hover:bg-green-500/10 py-4 text-lg font-semibold"
          >
            A.I Match
          </Button>
          
          <Button 
            variant="outline"
            className="bg-transparent border-2 border-gray-500 text-gray-400 hover:bg-gray-500/10 py-4 px-4"
          >
            <Settings size={20} />
          </Button>
        </div>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default EventPage;
