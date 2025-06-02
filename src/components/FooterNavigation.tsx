import { ArrowLeft, ArrowRight, Bell, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

const FooterNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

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
          <ArrowLeft size={20} />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleForward}
          className="text-gray-400 hover:text-white"
        >
          <ArrowRight size={20} />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleNotifications}
          className={cn(
            "text-gray-400 hover:text-white",
            location.pathname === '/notifications' && "text-purple-400"
          )}
        >
          <Bell size={20} />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleProfile}
          className={cn(
            "text-gray-400 hover:text-white",
            location.pathname === '/profile' && "text-purple-400"
          )}
        >
          <User size={20} />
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
          <Menu size={20} />
        </Button>
      </div>
    </div>
  );
};

export default FooterNavigation;
