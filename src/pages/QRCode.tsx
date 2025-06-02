import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Download, Share2, User, ArrowLeft, QrCode, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import FooterNavigation from '@/components/FooterNavigation';

const QRCodePage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [qrCodeUrl] = useState('https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://app.lovable.dev/event/surge-2025');

  const handleDownloadQR = () => {
    const link = document.createElement('a');
    link.href = qrCodeUrl;
    link.download = 'event-qr-code.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "QR Code Downloaded",
      description: "Your QR code has been downloaded successfully.",
    });
  };

  const handleDownloadSlide = () => {
    // Create a canvas for the projector slide
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 1920;
    canvas.height = 1080;

    if (ctx) {
      // Background
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Title
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 72px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Join Our Event', canvas.width / 2, 200);

      // Subtitle
      ctx.font = '48px Arial';
      ctx.fillText('Scan the QR Code to Connect', canvas.width / 2, 300);

      // Event name
      ctx.font = 'bold 64px Arial';
      ctx.fillStyle = '#a855f7';
      ctx.fillText('Surge 2025', canvas.width / 2, 400);

      // QR Code placeholder (in a real app, you'd load the actual QR image)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(canvas.width / 2 - 200, 500, 400, 400);
      ctx.fillStyle = '#000000';
      ctx.font = '24px Arial';
      ctx.fillText('QR CODE', canvas.width / 2, 720);

      // Instructions
      ctx.fillStyle = '#ffffff';
      ctx.font = '36px Arial';
      ctx.fillText('Use your phone camera to scan', canvas.width / 2, 980);
    }

    // Download the slide
    const link = document.createElement('a');
    link.href = canvas.toDataURL();
    link.download = 'event-projector-slide.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Projector Slide Downloaded",
      description: "Your projector slide has been downloaded successfully.",
    });
  };

  const handleShareQR = async () => {
    const eventUrl = 'https://app.lovable.dev/event/surge-2025';
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join Surge 2025',
          text: 'Scan this QR code to join our event!',
          url: eventUrl,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(eventUrl);
      toast({
        title: "Link Copied",
        description: "Event link has been copied to your clipboard.",
      });
    }
  };

  const handleViewEvent = () => {
    navigate('/event');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-20">
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" onClick={() => navigate('/event')} className="text-gray-400 hover:text-white p-2">
            <ArrowLeft size={24} />
          </Button>
          <div className="relative">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Your Event QR Code
            </h1>
            <p className="text-gray-400 text-sm">
              Share this QR code with your audience
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6">
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground text-center flex items-center justify-center gap-2">
              <QrCode size={24} />
              Event Successfully Created!
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Event Info */}
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-foreground">Surge 2025</h2>
              <p className="text-muted-foreground">Portland, OR</p>
              <div className="flex items-center justify-center gap-3 mt-4">
                <Avatar className="w-10 h-10">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-muted text-muted-foreground">
                    <User size={20} />
                  </AvatarFallback>
                </Avatar>
                <span className="text-foreground font-medium">Admin</span>
              </div>
            </div>

            {/* QR Code Display */}
            <div className="flex justify-center">
              <div className="bg-white p-6 rounded-lg">
                <img 
                  src={qrCodeUrl}
                  alt="Event QR Code" 
                  className="w-64 h-64"
                />
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-secondary/10 border border-border rounded-lg p-4">
              <p className="text-foreground text-sm leading-relaxed text-center">
                This QR code is unique to your event. Display it for attendees to scan and join your event network.
                The QR code links directly to your event page where people can connect with each other.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={handleViewEvent}
                className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground font-semibold py-3 rounded-lg shadow-lg transition-all duration-300"
              >
                <Eye size={20} className="mr-2" />
                View Your Event
              </Button>

              <Button
                onClick={handleDownloadQR}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg shadow-lg transition-all duration-300"
              >
                <Download size={20} className="mr-2" />
                Download QR Code
              </Button>

              <Button
                onClick={handleDownloadSlide}
                variant="outline"
                className="w-full border-border text-foreground hover:bg-accent font-semibold py-3 rounded-lg transition-all duration-300"
              >
                <Download size={20} className="mr-2" />
                Download Projector Slide
              </Button>

              <Button
                onClick={handleShareQR}
                variant="outline"
                className="w-full border-border text-foreground hover:bg-accent font-semibold py-3 rounded-lg transition-all duration-300"
              >
                <Share2 size={20} className="mr-2" />
                Share Event Link
              </Button>
            </div>

            {/* Important Notice */}
            <div className="bg-amber-950/20 border border-amber-700/30 rounded-lg p-4">
              <p className="text-amber-200 text-sm leading-relaxed">
                <strong>Important:</strong> This QR code is only valid for this specific event. If you host recurring events, 
                contact us for a permanent QR code solution.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <FooterNavigation />
    </div>
  );
};

export default QRCodePage;
