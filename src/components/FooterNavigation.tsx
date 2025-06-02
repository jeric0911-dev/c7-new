
import { ArrowLeft, ArrowRight, Bell, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const FooterNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Mock function to check for unread notifications
  // In a real app, this would come from your notification state/context
  const hasUnreadNotifications = () => {
    // This would normally check your notification store/context
    // For now, we'll simulate having unread direct messages or meetup requests
    return true; // Set to true to show the notification indicator
  };

  const handleBack = () => {
    window.history.back();
  };

  const handleForward = () => {
    window.history.forward();
  };

  const handleNotifications = () => {
    navigate('/notifications');
  };

  const handleProfile = () => {
    navigate('/profile');
  };

  const handleMenu = () => {
    navigate('/menu');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-secondary/20 backdrop-blur-lg border-t border-border/50 p-4 z-50">
      <div className="flex items-center justify-between max-w-screen-xl mx-auto">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleBack}
          className="text-gray-400 hover:text-white"
        >
          <ArrowLeft size={25} />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleForward}
          className="text-gray-400 hover:text-white"
        >
          <ArrowRight size={25} />
        </Button>

        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleNotifications}
            className={cn(
              "text-gray-400 hover:text-white",
              location.pathname === '/notifications' && "text-purple-400",
              hasUnreadNotifications() && location.pathname !== '/notifications' && "text-purple-400 animate-pulse"
            )}
          >
            <Bell size={25} />
          </Button>
          {hasUnreadNotifications() && location.pathname !== '/notifications' && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full animate-pulse shadow-lg shadow-purple-500/50"></div>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleProfile}
          className={cn(
            "text-gray-400 hover:text-white",
            location.pathname === '/profile' && "text-purple-400"
          )}
        >
          <User size={25} />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleMenu}
          className={cn(
            "text-gray-400 hover:text-white",
            location.pathname === '/' && "text-purple-400"
          )}
        >
          <Menu size={25} />
        </Button>
      </div>
    </div>
  );
};

export default FooterNavigation;
