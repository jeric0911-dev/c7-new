
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useSearchParams } from 'react-router-dom';
import FooterNavigation from '@/components/FooterNavigation';
import QRCodeHeader from '@/components/qr/QRCodeHeader';
import EventInfo from '@/components/qr/EventInfo';
import QRCodeDisplay from '@/components/qr/QRCodeDisplay';
import ShareableLink from '@/components/qr/ShareableLink';
import QRCodeInstructions from '@/components/qr/QRCodeInstructions';
import QRCodeActions from '@/components/qr/QRCodeActions';
import ImportantNotice from '@/components/qr/ImportantNotice';

const QRCodePage = () => {
  const [searchParams] = useSearchParams();
  
  const eventId = searchParams.get('eventId');
  const qrCodeFromUrl = searchParams.get('qrCode');
  const eventUrlFromUrl = searchParams.get('eventUrl');
  
  const [eventData, setEventData] = useState<any>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState(qrCodeFromUrl || '');
  const [eventUrl, setEventUrl] = useState(eventUrlFromUrl || '');

  useEffect(() => {
    if (eventId) {
      const storedData = localStorage.getItem(`event-${eventId}`);
      if (storedData) {
        const data = JSON.parse(storedData);
        setEventData(data);
        if (!qrCodeUrl) setQrCodeUrl(data.qrCodeUrl);
        if (!eventUrl) setEventUrl(data.eventUrl);
      }
    }
    
    if (!qrCodeUrl) {
      const fallbackEventUrl = `https://app.lovable.dev/event/${eventId || 'demo'}`;
      const fallbackQrCode = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(fallbackEventUrl)}`;
      setQrCodeUrl(fallbackQrCode);
      setEventUrl(fallbackEventUrl);
    }
  }, [eventId, qrCodeUrl, eventUrl]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-20">
      <QRCodeHeader />

      <div className="px-6 pb-6">
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground text-center flex items-center justify-center gap-2">
              Event Successfully Created!
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <EventInfo eventData={eventData} eventId={eventId} />
            <QRCodeDisplay qrCodeUrl={qrCodeUrl} />
            <ShareableLink eventUrl={eventUrl} />
            <QRCodeInstructions />
            <QRCodeActions 
              eventId={eventId} 
              qrCodeUrl={qrCodeUrl} 
              eventUrl={eventUrl} 
              eventData={eventData} 
            />
            <ImportantNotice />
          </CardContent>
        </Card>
      </div>

      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>

      <FooterNavigation />
    </div>
  );
};

export default QRCodePage;
