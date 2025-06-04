
const ImportantNotice = () => {
  return (
    <div className="bg-amber-950/20 border border-amber-700/30 rounded-lg p-4">
      <p className="text-amber-200 text-sm leading-relaxed">
        <strong>Important:</strong> This QR code is only valid for this specific event. If you host recurring events, 
        contact us for a permanent QR code solution.
      </p>
    </div>
  );
};

export default ImportantNotice;
