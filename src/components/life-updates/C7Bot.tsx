
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Mic } from 'lucide-react';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';
import { useC7Commands } from '@/hooks/useC7Commands';

interface C7BotProps {
  onVideoAction?: (action: string, data?: any) => void;
}

const C7Bot = ({ onVideoAction }: C7BotProps) => {
  const [isAwake, setIsAwake] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [lastCommand, setLastCommand] = useState<string>('');

  const { speakText } = useSpeechSynthesis();

  const activateC7 = () => {
    console.log('C7 activated!');
    setIsAwake(true);
    setIsActive(true);
    
    stopListening();
    speakText("Hello, this is C7. How can I help you today?");
    
    setTimeout(() => {
      startCommandListening();
    }, 3000);
  };

  const deactivateC7 = () => {
    console.log('C7 deactivated');
    setIsAwake(false);
    setIsActive(false);
    setLastCommand('');
    
    speakText("Goodbye! Say C7 to wake me up again.");
    stopListening();
    
    setTimeout(() => {
      startListeningForTrigger();
    }, 2000);
  };

  const { handleCommand } = useC7Commands({ onVideoAction, onDeactivate: deactivateC7 });

  const handleCommandWithHistory = (command: string) => {
    setLastCommand(command);
    handleCommand(command);
  };

  const {
    isListening,
    startListeningForTrigger,
    startCommandListening,
    stopListening
  } = useSpeechRecognition({
    onTriggerDetected: activateC7,
    onCommandDetected: handleCommandWithHistory,
    isActive
  });

  useEffect(() => {
    startListeningForTrigger();
    
    return () => {
      stopListening();
    };
  }, [startListeningForTrigger, stopListening]);

  const handleManualActivation = () => {
    if (!isActive) {
      activateC7();
    } else {
      deactivateC7();
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-40">
      <div className="relative">
        <Button
          onClick={handleManualActivation}
          className={`w-16 h-16 rounded-full p-0 transition-all duration-300 ${
            isAwake 
              ? 'bg-green-600 hover:bg-green-700 shadow-lg shadow-green-500/30 animate-pulse' 
              : 'bg-purple-600 hover:bg-purple-700'
          }`}
          title={isActive ? "C7 is active - Click to deactivate" : "Click to activate C7 or say 'C7'"}
        >
          <div className="relative w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <div className="w-6 h-6 bg-white/80 rounded-full"></div>
            <div className="absolute top-1 left-2 w-2 h-2 bg-white/60 rounded-full"></div>
          </div>
        </Button>

        {isListening && !isActive && (
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center animate-pulse">
            <Mic size={12} className="text-white" />
          </div>
        )}

        {isActive && (
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          </div>
        )}

        {isActive && (
          <div className="absolute bottom-full right-0 mb-2 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
            C7 is listening...
          </div>
        )}

        {lastCommand && (
          <div className="absolute bottom-full right-0 mb-8 bg-green-900/80 text-green-200 text-xs px-2 py-1 rounded whitespace-nowrap max-w-48">
            Last: {lastCommand}
          </div>
        )}
      </div>
    </div>
  );
};

export default C7Bot;
