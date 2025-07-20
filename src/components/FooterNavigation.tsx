
import { ArrowLeft, User, Bell, Home, Menu } from 'lucide-react';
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
    if (window.history.length > 1) {
      window.history.back();
    } else {
      // If no history, navigate to the event page as default
      navigate('/event');
    }
  };

  const handleProfile = () => {
    navigate('/profile-upload');
  };

  const handleNotifications = () => {
    navigate('/notifications');
  };

  const handleEventHome = () => {
    navigate('/event');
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
          className="text-gray-400 hover:text-white transition-colors"
          title="Go Back"
        >
          <ArrowLeft size={25} />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleProfile}
          className={cn(
            "text-gray-400 hover:text-white transition-colors",
            location.pathname === '/profile-upload' && "text-purple-400"
          )}
          title="Edit Profile"
        >
          <User size={25} />
        </Button>

        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleNotifications}
            className={cn(
              "text-gray-400 hover:text-white transition-colors",
              location.pathname === '/notifications' && "text-purple-400",
              hasUnreadNotifications() && location.pathname !== '/notifications' && "text-purple-400 animate-pulse"
            )}
            title="Notifications"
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
          onClick={handleEventHome}
          className={cn(
            "text-gray-400 hover:text-white transition-colors",
            location.pathname === '/event' && "text-purple-400"
          )}
          title="Event Home"
        >
          <Home size={25} />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleMenu}
          className={cn(
            "text-gray-400 hover:text-white transition-colors",
            location.pathname === '/menu' && "text-purple-400"
          )}
          title="Menu"
        >
          <Menu size={25} />
        </Button>
      </div>
    </div>
  );
};

export default FooterNavigation;
