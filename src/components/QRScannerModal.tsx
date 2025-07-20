
import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import ScannerViewfinder from '@/components/ScannerViewfinder';
import { addContact } from '@/services/contactsService';
import { supabase } from '@/integrations/supabase/client';
import { getContactsData } from '@/services/contactsService';

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QRScannerModal = ({ isOpen, onClose }: QRScannerModalProps) => {
  const [isScanning, setIsScanning] = useState(false);
  const [userQRCodeUrl, setUserQRCodeUrl] = useState<string>('');
  const { toast } = useToast();
  const { user } = useAuth();

  // Fetch user's QR code URL from their profile
  React.useEffect(() => {
    const fetchUserQRCode = async () => {
      if (user?.id) {
        try {
          const { data: profileData, error } = await supabase
            .from('profiles')
            .select('qr_code_url')
            .eq('id', user.id)
            .single();

          if (!error && profileData?.qr_code_url) {
            setUserQRCodeUrl(profileData.qr_code_url);
          } else {
            // Fallback: generate QR code if not stored
            const userProfileUrl = `${window.location.origin}/profile/${user.id}`;
            const fallbackQRCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(userProfileUrl)}`;
            setUserQRCodeUrl(fallbackQRCodeUrl);
          }
        } catch (error) {
          console.error('Error fetching user QR code:', error);
          // Fallback: generate QR code if error
          const userProfileUrl = `${window.location.origin}/profile/${user.id}`;
          const fallbackQRCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(userProfileUrl)}`;
          setUserQRCodeUrl(fallbackQRCodeUrl);
        }
      }
    };

    fetchUserQRCode();
  }, [user?.id]);

  if (!isOpen) return null;

  const handleScanComplete = async (data: string) => {
    setIsScanning(false);

    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to add contacts.",
        variant: "destructive"
      });
      return;
    }

    try {
      // Parse the scanned data - expect a profile URL
      const profileUrl = new URL(data);
      const pathParts = profileUrl.pathname.split('/');
      const scannedUserId = pathParts[pathParts.length - 1]; // Get the user ID from the URL

      if (scannedUserId === user.id) {
        toast({
          title: "Cannot Add Self",
          description: "You cannot add yourself as a contact.",
          variant: "destructive"
        });
        return;
      }

      // Fetch the scanned user's profile from Supabase
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', scannedUserId)
        .single();

      if (profileError || !profileData) {
        toast({
          title: "Profile Not Found",
          description: "The scanned profile could not be found. Make sure the QR code is from a valid C7Link user.",
          variant: "destructive"
        });
        return;
      }

      // Check if contact already exists
      const existingContacts = await getContactsData(user.id);
      const contactExists = existingContacts.some(contact => contact.id === scannedUserId);

      if (contactExists) {
        toast({
          title: "Contact Already Exists",
          description: `${profileData.name || 'This user'} is already in your contacts.`,
        });
        return;
      }

      // Create contact object for the scanned user
      const contact = {
        id: profileData.id,
        name: profileData.name || 'Anonymous User',
        profession: profileData.profession || 'Professional',
        image: profileData.photo || '/placeholder.svg',
        mission: profileData.mission || 'No mission shared yet.',
        eventTitle: 'C7Link Event',
        link: `${window.location.origin}/profile/${profileData.id}`
      };

      // Get current user's profile for the reverse contact
      const { data: currentUserProfile, error: currentUserError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (currentUserError || !currentUserProfile) {
        toast({
          title: "Profile Error",
          description: "Could not retrieve your profile. Please update your profile first.",
          variant: "destructive"
        });
        return;
      }

      // Create contact object for the current user (to add to scanned user's contacts)
      const currentUserContact = {
        id: user.id,
        name: currentUserProfile.name || user.user_metadata?.full_name || user.email || 'Anonymous User',
        profession: currentUserProfile.profession || user.user_metadata?.profession || 'Professional',
        image: currentUserProfile.photo || user.user_metadata?.photo || '/placeholder.svg',
        mission: currentUserProfile.mission || user.user_metadata?.mission || 'No mission shared yet.',
        eventTitle: 'C7Link Event',
        link: `${window.location.origin}/profile/${user.id}`
      };

      // Add both contacts simultaneously
      await Promise.all([
        addContact(contact, user.id),
        addContact(currentUserContact, scannedUserId)
      ]);

      toast({
        title: "Contact Exchange Successful! 🎉",
        description: `You and ${contact.name} have been added to each other's contacts. You can now message and schedule meetups!`,
      });

      console.log('Bidirectional contact exchange completed:', {
        scannedUser: contact,
        currentUser: currentUserContact
      });

      // Close the modal after successful exchange
      setTimeout(() => {
        onClose();
      }, 2000);

    } catch (error) {
      console.error('Error processing scanned QR code:', error);
      toast({
        title: "Scan Error",
        description: "Failed to process the scanned QR code. Please try again.",
        variant: "destructive"
      });
    }
  };

  const startScanning = () => {
    setIsScanning(true);
  };

  const stopScanning = () => {
    setIsScanning(false);
  };


  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">QR Scanner</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-400 hover:text-white p-2"
          >
            <X size={20} />
          </Button>
        </div>

        {/* Scanner Section */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-white mb-4">Scan QR Code</h3>
          <div className="mb-4">
            <ScannerViewfinder
              isScanning={isScanning}
              onScanComplete={handleScanComplete}
            />
          </div>
          <div className="flex justify-center">
            <Button
              onClick={isScanning ? stopScanning : startScanning}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${isScanning
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white'
                }`}
            >
              {isScanning ? 'Stop Scanning' : 'Start Scanning'}
            </Button>
          </div>
        </div>

        {/* User's Unique Profile QR Code Section */}
        <div className="border-t border-gray-700 pt-6">
          <h3 className="text-lg font-medium text-white mb-4 text-center">Your Unique Profile QR Code</h3>
          <div className="flex justify-center mb-4">
            <div className="bg-white p-4 rounded-lg shadow-lg">
              {userQRCodeUrl ? (
                <img
                  src={userQRCodeUrl}
                  alt="Your Unique Profile QR Code"
                  className="w-48 h-48"
                />
              ) : (
                <div className="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-gray-500">Loading QR Code...</div>
                </div>
              )}
            </div>
          </div>
          <div className="text-center space-y-2">
            <p className="text-sm text-gray-400">
              Others can scan this code to add you to their contacts
            </p>
            <p className="text-xs text-gray-500">
              Profile ID: {user?.id || 'Not logged in'}
            </p>
            {userQRCodeUrl && (
              <Button
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = userQRCodeUrl;
                  link.download = `c7link-qr-${user?.id}.png`;
                  link.click();
                }}
                variant="outline"
                size="sm"
                className="mt-2 bg-purple-900/30 border-purple-500/30 text-purple-300 hover:bg-purple-800/30"
              >
                Download QR Code
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QRScannerModal;
