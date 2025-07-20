import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ArrowLeft, QrCode, Users, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import FloatingQRButton from '@/components/FloatingQRButton';
import QRScannerModal from '@/components/QRScannerModal';
import { supabase } from '@/integrations/supabase/client';

const TestQRCode = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userQRCodeUrl, setUserQRCodeUrl] = useState<string>('');
  const [userProfile, setUserProfile] = useState<any>(null);

  // Fetch user's QR code and profile
  useEffect(() => {
    const fetchUserData = async () => {
      if (user?.id) {
        try {
          const { data: profileData, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();

          if (!error && profileData) {
            setUserProfile(profileData);
            if (profileData.qr_code_url) {
              setUserQRCodeUrl(profileData.qr_code_url);
            } else {
              // Generate QR code if not stored
              const userProfileUrl = `${window.location.origin}/profile/${user.id}`;
              const fallbackQRCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(userProfileUrl)}`;
              setUserQRCodeUrl(fallbackQRCodeUrl);
            }
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      }
    };

    fetchUserData();
  });

  const handleTestScan = () => {
    setIsModalOpen(true);
  };

  const handleDownloadQR = () => {
    if (userQRCodeUrl) {
      const link = document.createElement('a');
      link.href = userQRCodeUrl;
      link.download = `c7link-qr-${user?.id}.png`;
      link.click();
      toast({
        title: "QR Code Downloaded",
        description: "Your QR code has been saved to your device.",
      });
    }
  };

  const handleCreateTestProfile = () => {
    toast({
      title: "Test Profile Created",
      description: "A test profile has been created for demonstration purposes.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white pb-24">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => navigate(-1)} className="text-purple-400 hover:text-white">
            <ArrowLeft size={24} />
          </Button>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              QR Code Test
            </h1>
            <p className="text-gray-400 text-sm">
              Test the bidirectional contact exchange feature
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 space-y-6">
        {/* Your QR Code */}
        <Card className="bg-card/20 border-purple-500/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-center flex items-center justify-center gap-2">
              <QrCode className="text-purple-400" size={24} />
              Your QR Code
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center">
              <div className="bg-white p-4 rounded-lg shadow-lg">
                {userQRCodeUrl ? (
                  <img
                    src={userQRCodeUrl}
                    alt="Your QR Code"
                    className="w-64 h-64"
                  />
                ) : (
                  <div className="w-64 h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                    <div className="text-gray-500">Loading QR Code...</div>
                  </div>
                )}
              </div>
            </div>
            <div className="text-center space-y-2">
              <p className="text-gray-300">
                This is your unique QR code. Others can scan it to add you to their contacts.
              </p>
              <div className="flex gap-2 justify-center">
                <Button
                  onClick={handleDownloadQR}
                  variant="outline"
                  className="bg-purple-900/30 border-purple-500/30 text-purple-300 hover:bg-purple-800/30"
                >
                  <Download size={16} className="mr-2" />
                  Download QR Code
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Test Instructions */}
        <Card className="bg-card/20 border-purple-500/30 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-white text-center flex items-center justify-center gap-2">
              <Users className="text-purple-400" size={24} />
              How to Test
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5">
                  1
                </div>
                <p className="text-gray-300">
                  <strong>Create a Profile:</strong> Make sure you have a complete profile with your information.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5">
                  2
                </div>
                <p className="text-gray-300">
                  <strong>Test the Scanner:</strong> Click the "Test QR Scanner" button below to open the scanner modal.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5">
                  3
                </div>
                <p className="text-gray-300">
                  <strong>Simulate Scanning:</strong> Use the "Test Scan" button in the scanner to simulate scanning another user's QR code.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5">
                  4
                </div>
                <p className="text-gray-300">
                  <strong>Verify Contact Exchange:</strong> Check your contacts page to see if the bidirectional contact exchange worked.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Test Actions */}
        <div className="space-y-4">
          <Button
            onClick={handleTestScan}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 rounded-lg shadow-lg transition-all duration-300"
          >
            <QrCode size={20} className="mr-2" />
            Test QR Scanner
          </Button>

          <Button
            onClick={() => navigate('/contacts')}
            variant="outline"
            className="w-full border-purple-500/30 text-purple-300 hover:bg-purple-800/30 font-semibold py-3 rounded-lg transition-all duration-300"
          >
            <Users size={20} className="mr-2" />
            View My Contacts
          </Button>

          <Button
            onClick={() => navigate('/profile')}
            variant="outline"
            className="w-full border-purple-500/30 text-purple-300 hover:bg-purple-800/30 font-semibold py-3 rounded-lg transition-all duration-300"
          >
            Update My Profile
          </Button>
        </div>

        {/* User Info */}
        {userProfile && (
          <Card className="bg-card/20 border-purple-500/30 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white text-center">Your Profile Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-400">Name:</span>
                <span className="text-white">{userProfile.name || 'Not set'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Profession:</span>
                <span className="text-white">{userProfile.profession || 'Not set'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">User ID:</span>
                <span className="text-white font-mono text-sm">{user?.id}</span>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* QR Scanner Modal */}
      <QRScannerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Floating QR Button */}
      <FloatingQRButton />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default TestQRCode; 