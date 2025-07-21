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
  Menu,
  Flag,
  PenTool,
  UserPlus,
  Calendar,
  Shield,
  QrCode,
  Video
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import FooterNavigation from '@/components/FooterNavigation';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import FloatingQRButton from '@/components/FloatingQRButton';
import { useAdminProfile } from '@/hooks/useAdminProfile';

const HamburgerMenu = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { signOut } = useAuth();
  const { toast } = useToast();
  const { data: adminProfile } = useAdminProfile();

  const getAdminImage = () => {
    if (adminProfile?.profile_image_url) {
      return adminProfile.profile_image_url;
    }
    return '/lovable-uploads/40411868-a364-4de9-96ec-92e6728bb7a4.png';
  };

  const getAdminName = () => {
    if (adminProfile?.display_name) {
      return adminProfile.display_name;
    }
    return 'Event Admin';
  };

  // Check if user is event creator/admin
  const isEventCreator = () => {
    // Check if user is authenticated and has admin privileges
    const adminAuthenticated = localStorage.getItem('adminAuthenticated');
    const adminType = localStorage.getItem('adminType');

    // Return true only if user is a master admin or regular admin
    return adminAuthenticated === 'true' && (adminType === 'master' || adminType === 'regular');
  };

  // Check if user is a regular user (not admin)
  const isRegularUser = () => {
    const adminAuthenticated = localStorage.getItem('adminAuthenticated');
    return !adminAuthenticated || adminAuthenticated !== 'true';
  };

  const menuItems = [
    {
      icon: User,
      label: 'Edit Profile',
      action: () => {
        navigate('/profile');
        setIsOpen(false);
      },
      className: 'text-white hover:text-gray-200'
    },
    {
      icon: Bell,
      label: 'Notifications',
      action: () => {
        navigate('/notifications');
        setIsOpen(false);
      },
      className: 'text-white hover:text-gray-200'
    },
    {
      icon: UserPlus,
      label: 'Contacts',
      action: () => {
        navigate('/contacts');
        setIsOpen(false);
      },
      className: 'text-white hover:text-gray-200'
    },
    {
      icon: Calendar,
      label: 'Calendar',
      action: () => {
        navigate('/meetup-calendar');
        setIsOpen(false);
      },
      className: 'text-white hover:text-gray-200'
    },
    // Admin functions - only show to admins
    ...(isEventCreator() ? [
      {
        icon: Shield,
        label: 'Admin Messaging',
        action: () => {
          navigate('/direct-message', {
            state: {
              contact: {
                id: 'admin',
                name: getAdminName(),
                profession: 'Event Administrator',
                image: getAdminImage(),
                mission: ''
              }
            }
          });
          setIsOpen(false);
        },
        className: 'text-white hover:text-gray-200 bg-purple-600/20 hover:bg-purple-600/40'
      },
      {
        icon: PenTool,
        label: 'Event Post',
        action: () => {
          navigate('/livenewsstream');
          setIsOpen(false);
        },
        className: 'text-white hover:text-gray-200 bg-purple-600/20 hover:bg-purple-600/40'
      },
      {
        icon: Users,
        label: 'Create Crowd',
        action: () => {
          navigate('/create-crowd');
          setIsOpen(false);
        },
        className: 'text-white hover:text-gray-200'
      }
    ] : []),
    // Regular user functions - show to everyone
    ...(isRegularUser() ? [
      {
        icon: Shield,
        label: 'Contact Admin',
        action: () => {
          navigate('/direct-message', {
            state: {
              contact: {
                id: 'admin',
                name: getAdminName(),
                profession: 'Event Administrator',
                image: getAdminImage(),
                mission: ''
              }
            }
          });
          setIsOpen(false);
        },
        className: 'text-white hover:text-gray-200'
      }
    ] : []),
    {
      icon: Shield,
      label: 'Admin Portal',
      action: () => {
        navigate('/admin/auth');
        setIsOpen(false);
      },
      className: 'text-white hover:text-gray-200 bg-purple-600/20 hover:bg-purple-600/40'
    },
    {
      icon: FileText,
      label: 'User Agreement',
      action: () => {
        navigate('/user-agreement');
        setIsOpen(false);
      },
      className: 'text-white hover:text-gray-200'
    },
    {
      icon: MessageCircle,
      label: 'Contact Us',
      action: () => {
        navigate('/contact-us');
        setIsOpen(false);
      },
      className: 'text-white hover:text-gray-200'
    },
    {
      icon: Flag,
      label: 'Report Abuse or User',
      action: () => {
        // Add report abuse logic here
        console.log('Report abuse clicked');
        setIsOpen(false);
      },
      className: 'text-white hover:text-gray-200'
    },
    {
      icon: PauseCircle,
      label: 'Pause Account',
      action: () => {
        // Add pause account logic here
        console.log('Pause account clicked');
        setIsOpen(false);
      },
      className: 'text-white hover:text-gray-200'
    },
    {
      icon: Trash2,
      label: 'Delete Account',
      action: () => {
        // Add delete account logic here
        console.log('Delete account clicked');
        setIsOpen(false);
      },
      className: 'text-white hover:text-gray-200'
    },

    {
      icon: Video,
      label: 'Test Video Upload',
      action: () => {
        navigate('/video-upload-test');
        setIsOpen(false);
      },
      className: 'text-white hover:text-gray-200 bg-blue-600/20 hover:bg-blue-600/40'
    },
    {
      icon: LogOut,
      label: 'Log Out',
      action: async () => {
        try {
          await signOut();
          toast({
            title: "Logged Out",
            description: "You have been successfully logged out."
          });
        } catch (error) {
          console.error('Logout error:', error);
          toast({
            title: "Logout Failed",
            description: "There was an error logging out. Please try again.",
            variant: "destructive"
          });
        }
        setIsOpen(false);
      },
      className: 'text-white hover:text-gray-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-24">
      {/* Header */}
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            Menu
          </h1>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:text-gray-200 hover:bg-black/20">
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
                      "w-full justify-start gap-3 h-12 text-left bg-black/60 hover:bg-black/80 border border-white/20 relative",
                      item.className
                    )}
                  >
                    <item.icon size={20} />
                    <span className="text-sm font-medium">{item.label}</span>
                    {item.label === 'Create Crowd' && (
                      <span className="absolute right-2 text-xs text-purple-400 font-medium">Coming soon</span>
                    )}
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
                "h-24 flex flex-col gap-2 bg-black/60 border border-white/20 hover:bg-black/80 transition-colors relative",
                item.className
              )}
            >
              <item.icon size={24} />
              <span className="text-xs font-medium text-center text-white">{item.label}</span>
              {item.label === 'Create Crowd' && (
                <span className="absolute top-2 right-2 text-xs text-purple-400 font-medium">Coming soon</span>
              )}
            </Button>
          ))}
        </div>
      </div>

      {/* Footer Navigation */}
      <FooterNavigation />

      {/* Floating QR Scanner Button */}
      <FloatingQRButton />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default HamburgerMenu;
