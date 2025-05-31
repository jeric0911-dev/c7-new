
import { MessageSquare, Settings, RefreshCcw, Heart, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';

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
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Surge 2025</h1>
            <p className="text-gray-400 text-lg">Portland, OR</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white p-2"
          >
            <Newspaper size={20} />
          </Button>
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
        <div className="flex gap-3 mb-8">
          <Button 
            variant="outline"
            className="flex-1 bg-transparent border-2 border-blue-500 text-blue-400 hover:bg-blue-500/10 py-4 text-lg font-semibold flex items-center gap-2"
          >
            <RefreshCcw size={20} />
            CROWD
          </Button>
          
          <Button 
            variant="outline"
            className="flex-1 bg-transparent border-2 border-green-500 text-green-400 hover:bg-green-500/10 py-4 text-lg font-semibold flex items-center gap-2"
          >
            <RefreshCcw size={20} />
            A.I Match
          </Button>
          
          <Button 
            variant="outline"
            className="bg-transparent border-2 border-gray-500 text-gray-400 hover:bg-gray-500/10 py-4 px-4"
          >
            <Settings size={20} />
          </Button>
        </div>

        {/* Profile Cards */}
        <div className="space-y-4">
          {/* Profile Card 1 */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-start gap-4 mb-4">
                <div className="relative">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src="https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?w=100&h=100&fit=crop" />
                    <AvatarFallback className="bg-gray-700 text-white">JS</AvatarFallback>
                  </Avatar>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-lg">Jane Smith</h3>
                  <p className="text-blue-400 mb-2">Software Engineer</p>
                  <p className="text-gray-300 text-sm">Building innovative tech solutions to connect people and transform communities through code.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700/50">
                  Message
                </Button>
                <Button size="sm" variant="outline" className="flex-1 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700/50">
                  Meetup Request
                </Button>
                <Button size="sm" variant="outline" className="bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700/50 px-2">
                  <Heart size={12} />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Profile Card 2 */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-start gap-4 mb-4">
                <div className="relative">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src="https://images.unsplash.com/photo-1485833077593-4278bba3f11f?w=100&h=100&fit=crop" />
                    <AvatarFallback className="bg-gray-700 text-white">MJ</AvatarFallback>
                  </Avatar>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-lg">Michael Johnson</h3>
                  <p className="text-green-400 mb-2">Creative Director</p>
                  <p className="text-gray-300 text-sm">Passionate about visual storytelling and creating meaningful brand experiences that inspire.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700/50">
                  Message
                </Button>
                <Button size="sm" variant="outline" className="flex-1 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700/50">
                  Meetup Request
                </Button>
                <Button size="sm" variant="outline" className="bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700/50 px-2">
                  <Heart size={12} />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Profile Card 3 */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-start gap-4 mb-4">
                <div className="relative">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src="https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=100&h=100&fit=crop" />
                    <AvatarFallback className="bg-gray-700 text-white">SD</AvatarFallback>
                  </Avatar>
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-lg">Sarah Davis</h3>
                  <p className="text-purple-400 mb-2">Data Scientist</p>
                  <p className="text-gray-300 text-sm">Using data insights to solve complex problems and drive positive change in healthcare and beyond.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700/50">
                  Message
                </Button>
                <Button size="sm" variant="outline" className="flex-1 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700/50">
                  Meetup Request
                </Button>
                <Button size="sm" variant="outline" className="bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700/50 px-2">
                  <Heart size={12} />
                </Button>
              </div>
            </CardContent>
          </Card>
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
