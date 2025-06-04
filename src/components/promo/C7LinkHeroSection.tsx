import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, QrCode } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import VideoDemo from '@/components/VideoDemo';

const C7LinkHeroSection = () => {
  const navigate = useNavigate();
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <div className="relative overflow-hidden">
      {/* Header with Auth Buttons */}
      <div className="relative z-10 p-4">
        <div className="flex justify-end items-center gap-3">
          <Button
            variant="ghost"
            onClick={() => navigate('/login')}
            className="text-purple-300 hover:text-white hover:bg-purple-600/30"
          >
            Forgot Password?
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate('/login')}
            className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white"
          >
            Sign In
          </Button>
          <Button
            onClick={() => navigate('/signup')}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            Sign Up
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* QR Code Icon */}
          <div className="flex justify-center mb-6">
            <Button
              onClick={() => navigate('/qr-scanner')}
              variant="ghost"
              size="lg"
              className="p-4 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-400/30 rounded-full transition-all duration-300"
            >
              <QrCode size={32} className="text-purple-300" />
            </Button>
          </div>
          
          <div className="flex justify-center mb-8">
            <img 
              src="/lovable-uploads/4f4028be-dd8f-4fa1-a11c-635c51f719a7.png"
              alt="C7Link Logo"
              className="h-24 object-contain"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Connect For Life
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-200 mb-8 max-w-3xl mx-auto">
            The revolutionary webapp that transforms how you network, communicate, and stay connected at events. 
            Experience the future of professional networking.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => navigate('/signup')}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg rounded-full flex items-center gap-2"
            >
              Get Started <ArrowRight size={20} />
            </Button>
            <Button 
              onClick={() => setIsVideoOpen(true)}
              variant="outline"
              className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-4 text-lg rounded-full"
            >
              Try Demo
            </Button>
          </div>
        </div>
      </div>
      
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Video Demo Modal */}
      <VideoDemo isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
    </div>
  );
};

export default C7LinkHeroSection;
