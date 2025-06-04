
import { Button } from '@/components/ui/button';
import { Download, Share2, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

interface QRCodeActionsProps {
  eventId: string | null;
  qrCodeUrl: string;
  eventUrl: string;
  eventData: any;
}

const QRCodeActions = ({ eventId, qrCodeUrl, eventUrl, eventData }: QRCodeActionsProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleDownloadQR = () => {
    const link = document.createElement('a');
    link.href = qrCodeUrl;
    link.download = `${eventData?.name || 'event'}-qr-code.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "QR Code Downloaded",
      description: "Your QR code has been downloaded successfully.",
    });
  };

  const handleDownloadSlide = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 1920;
    canvas.height = 1080;

    if (ctx) {
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 72px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Join Our Event', canvas.width / 2, 200);

      ctx.font = '48px Arial';
      ctx.fillText('Scan the QR Code to Connect', canvas.width / 2, 300);

      ctx.font = 'bold 64px Arial';
      ctx.fillStyle = '#a855f7';
      ctx.fillText('Surge 2025', canvas.width / 2, 400);

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(canvas.width / 2 - 200, 500, 400, 400);
      ctx.fillStyle = '#000000';
      ctx.font = '24px Arial';
      ctx.fillText('QR CODE', canvas.width / 2, 720);

      ctx.fillStyle = '#ffffff';
      ctx.font = '36px Arial';
      ctx.fillText('Use your phone camera to scan', canvas.width / 2, 980);
    }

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
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Join ${eventData?.name || 'Our Event'}`,
          text: 'Scan this QR code to join our event!',
          url: eventUrl,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      await navigator.clipboard.writeText(eventUrl);
      toast({
        title: "Link Copied",
        description: "Event link has been copied to your clipboard.",
      });
    }
  };

  const handleViewEvent = () => {
    if (eventId) {
      navigate(`/event?id=${eventId}`);
    } else {
      navigate('/event');
    }
  };

  return (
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
  );
};

export default QRCodeActions;
