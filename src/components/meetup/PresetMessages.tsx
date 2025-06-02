
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bookmark } from 'lucide-react';

interface PresetMessagesProps {
  onPresetMessage: (message: string) => void;
  onQuickMessage: () => void;
  savedMessage: string;
}

const PresetMessages = ({ onPresetMessage, onQuickMessage, savedMessage }: PresetMessagesProps) => {
  const presetMessages = [
    {
      id: 1,
      text: "Do you have time to meet now?",
      description: "Immediate meetup"
    },
    {
      id: 2,
      text: "Can we meet some time today?",
      description: "Same day meetup"
    },
    {
      id: 3,
      text: "If it sounds good, let's set up a time to meet this week.",
      description: "Weekly meetup"
    }
  ];

  return (
    <Card className="bg-card border-border backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-card-foreground text-lg">Quick Meetup Requests</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {presetMessages.map((preset) => (
          <Button
            key={preset.id}
            onClick={() => onPresetMessage(preset.text)}
            variant="outline"
            className="w-full text-left h-auto p-3 sm:p-4 bg-secondary/20 border-border hover:bg-secondary/30 transition-colors"
          >
            <div className="space-y-1 w-full">
              <div className="text-sm font-medium text-foreground text-left">{preset.description}</div>
              <div className="text-xs text-muted-foreground leading-relaxed text-left whitespace-normal">
                "{preset.text}"
              </div>
            </div>
          </Button>
        ))}
        
        {savedMessage && (
          <Button
            onClick={onQuickMessage}
            variant="outline"
            className="w-full text-left h-auto p-3 sm:p-4 bg-purple-500/20 border-purple-400 hover:bg-purple-500/30 transition-colors"
          >
            <div className="space-y-1 w-full">
              <div className="text-sm font-medium text-purple-200 text-left flex items-center gap-2">
                <Bookmark size={16} />
                Saved Custom Message
              </div>
              <div className="text-xs text-purple-300 leading-relaxed text-left whitespace-normal">
                "{savedMessage}"
              </div>
            </div>
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default PresetMessages;
