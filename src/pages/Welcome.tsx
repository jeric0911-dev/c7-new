
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import C7LinkLogo from '@/components/C7LinkLogo';
import CreateCrowdButton from '@/components/CreateCrowdButton';
import { QrCode } from 'lucide-react';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white flex items-center justify-center p-6">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-2xl relative z-10 text-center space-y-8">
        {/* Centered Logo */}
        <div className="flex justify-center">
          <C7LinkLogo size="xl" />
        </div>

        {/* Welcome Message */}
        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Welcome to C7Link
          </h1>
          
          <div className="space-y-4">
            <p className="text-xl text-purple-200 leading-relaxed">
              <strong>Thank you for signing up! Please scan the QR code for your event now.</strong>
            </p>
            
            {/* QR Code Scanner Button */}
            <div className="py-4">
              <Button 
                onClick={() => navigate('/qr-scanner')}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-4 text-lg rounded-lg flex items-center gap-3 mx-auto"
              >
                <QrCode size={24} />
                Scan QR Code
              </Button>
            </div>

            <p className="text-lg text-purple-200 leading-relaxed">
              <strong>If you don't have a crowd or event to join, consider starting one!</strong>
            </p>
          </div>
        </div>

        {/* Start a Crowd Button */}
        <div className="py-6">
          <CreateCrowdButton />
        </div>

        {/* Instructions */}
        <div className="bg-secondary/10 border border-purple-400/30 rounded-lg p-6 text-left">
          <p className="text-purple-200 leading-relaxed">
            Unlike other social media sites, our event networking pages are always kept private 
            unless you're invited to join by link or QR code.
          </p>
        </div>

        {/* Additional Navigation */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/browse-events')}
            className="text-purple-300 hover:text-white hover:bg-purple-600/30"
          >
            Browse Events
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
