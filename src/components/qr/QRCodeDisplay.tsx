
interface QRCodeDisplayProps {
  qrCodeUrl: string;
}

const QRCodeDisplay = ({ qrCodeUrl }: QRCodeDisplayProps) => {
  return (
    <div className="flex justify-center">
      <div className="bg-white p-6 rounded-lg">
        <img 
          src={qrCodeUrl}
          alt="Event QR Code" 
          className="w-80 h-80"
        />
      </div>
    </div>
  );
};

export default QRCodeDisplay;
