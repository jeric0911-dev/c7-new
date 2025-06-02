
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from '@/components/ui/sheet';
import { 
  User, 
  Bell, 
  Users, 
  FileText, 
  MessageCircle, 
  Trash2, 
  PauseCircle, 
  LogOut,
  Menu
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import FooterNavigation from '@/components/FooterNavigation';

const HamburgerMenu = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    {
      icon: User,
      label: 'Edit Profile',
      action: () => {
        navigate('/profile');
        setIsOpen(false);
      },
      className: 'text-blue-400 hover:text-blue-300'
    },
    {
      icon: Bell,
      label: 'Notifications',
      action: () => {
        navigate('/notifications');
        setIsOpen(false);
      },
      className: 'text-purple-400 hover:text-purple-300'
    },
    {
      icon: Users,
      label: 'Create Crowd',
      action: () => {
        navigate('/create-crowd');
        setIsOpen(false);
      },
      className: 'text-green-400 hover:text-green-300'
    },
    {
      icon: FileText,
      label: 'User Agreement',
      action: () => {
        navigate('/user-agreement');
        setIsOpen(false);
      },
      className: 'text-gray-400 hover:text-gray-300'
    },
    {
      icon: MessageCircle,
      label: 'Contact Us',
      action: () => {
        navigate('/contact-us');
        setIsOpen(false);
      },
      className: 'text-cyan-400 hover:text-cyan-300'
    },
    {
      icon: PauseCircle,
      label: 'Pause Account',
      action: () => {
        // Add pause account logic here
        console.log('Pause account clicked');
        setIsOpen(false);
      },
      className: 'text-yellow-400 hover:text-yellow-300'
    },
    {
      icon: Trash2,
      label: 'Delete Account',
      action: () => {
        // Add delete account logic here
        console.log('Delete account clicked');
        setIsOpen(false);
      },
      className: 'text-red-400 hover:text-red-300'
    },
    {
      icon: LogOut,
      label: 'Log Out',
      action: () => {
        // Add logout logic here
        console.log('Log out clicked');
        setIsOpen(false);
      },
      className: 'text-orange-400 hover:text-orange-300'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-24">
      {/* Header */}
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Menu
          </h1>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                <Menu size={24} />
              </Button>
            </SheetTrigger>
            <SheetContent 
              side="right" 
              className="w-80 bg-gradient-to-b from-purple-950 to-indigo-950 border-l border-purple-800/50"
            >
              <SheetHeader>
                <SheetTitle className="text-white text-lg font-semibold">
                  Menu Options
                </SheetTitle>
              </SheetHeader>
              <div className="mt-8 space-y-2">
                {menuItems.map((item, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    onClick={item.action}
                    className={cn(
                      "w-full justify-start gap-3 h-12 text-left hover:bg-white/10",
                      item.className
                    )}
                  >
                    <item.icon size={20} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </Button>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Main Content - Menu Grid */}
      <div className="px-4 sm:px-6 pb-6">
        <div className="grid grid-cols-2 gap-4">
          {menuItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              onClick={item.action}
              className={cn(
                "h-24 flex flex-col gap-2 bg-secondary/10 border border-border/20 hover:bg-secondary/20 transition-colors",
                item.className
              )}
            >
              <item.icon size={24} />
              <span className="text-xs font-medium text-center">{item.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Footer Navigation */}
      <FooterNavigation />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default HamburgerMenu;
