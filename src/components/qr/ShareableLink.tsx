
import { Button } from '@/components/ui/button';
import { Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ShareableLinkProps {
  eventUrl: string;
}

const ShareableLink = ({ eventUrl }: ShareableLinkProps) => {
  const { toast } = useToast();

  const handleCopyEventLink = async () => {
    await navigator.clipboard.writeText(eventUrl);
    toast({
      title: "Event Link Copied",
      description: "Shareable event link has been copied to your clipboard.",
    });
  };

  return (
    <div className="bg-secondary/10 border border-border rounded-lg p-4">
      <p className="text-foreground text-sm font-medium mb-2">Shareable Event Link:</p>
      <div className="flex items-center gap-2">
        <input 
          type="text" 
          value={eventUrl}
          readOnly
          className="flex-1 bg-background border border-border rounded px-3 py-2 text-sm text-foreground"
        />
        <Button
          onClick={handleCopyEventLink}
          variant="outline"
          size="icon"
          className="shrink-0"
        >
          <Copy size={16} />
        </Button>
      </div>
    </div>
  );
};

export default ShareableLink;
