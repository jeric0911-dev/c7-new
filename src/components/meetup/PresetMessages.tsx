
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MessageCircle, Zap, X } from 'lucide-react';

interface PresetMessagesProps {
  onPresetMessage: (message: string) => void;
  onQuickMessage: () => void;
  savedMessage: string;
  onDeleteSavedMessage?: () => void;
}

const PresetMessages = ({ onPresetMessage, onQuickMessage, savedMessage, onDeleteSavedMessage }: PresetMessagesProps) => {
  const presetMessages = [
    "Can you send me the slides for the presentation?",
    "I'd love to meetup soon to hear more about you and your vision.",
    "Can you send me the time schedule?"
  ];

  return (
    <Card className="bg-card border-border backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-card-foreground text-lg">Quick Meetup Requests</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid gap-2">
          {presetMessages.map((message, index) => (
            <Button
              key={index}
              variant="outline"
              onClick={() => onPresetMessage(message)}
              className="justify-start h-auto p-3 text-left whitespace-normal bg-secondary border-2 border-purple-500 text-secondary-foreground hover:bg-purple-700/20 hover:border-purple-400 transition-all duration-200"
            >
              <MessageCircle size={16} className="mr-2 flex-shrink-0" />
              {message}
            </Button>
          ))}
        </div>
        
        {savedMessage && (
          <div className="pt-2 border-t border-border/30">
            <div className="relative">
              <Button
                variant="outline"
                onClick={onQuickMessage}
                className="justify-start h-auto p-3 pr-10 text-left whitespace-normal bg-purple-600/10 border-2 border-purple-500 text-foreground hover:bg-purple-700/20 hover:border-purple-400 transition-all duration-200 w-full"
              >
                <Zap size={16} className="mr-2 flex-shrink-0" />
                <div>
                  <div className="font-medium text-xs text-purple-400 mb-1">Your Saved Message:</div>
                  <div className="text-sm">{savedMessage}</div>
                </div>
              </Button>
              {onDeleteSavedMessage && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onDeleteSavedMessage}
                  className="absolute top-2 right-2 p-1 h-6 w-6 text-muted-foreground hover:text-red-400 hover:bg-red-400/10"
                >
                  <X size={12} />
                </Button>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PresetMessages;
