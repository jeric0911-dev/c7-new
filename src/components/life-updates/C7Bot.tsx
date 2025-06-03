
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff } from 'lucide-react';

interface C7BotProps {
  onVideoAction?: (action: string, data?: any) => void;
}

const C7Bot = ({ onVideoAction }: C7BotProps) => {
  const [isListening, setIsListening] = useState(false);
  const [isAwake, setIsAwake] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [lastCommand, setLastCommand] = useState<string>('');
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    startListeningForTrigger();
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const startListeningForTrigger = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      console.warn('Speech recognition is not supported in your browser');
      return;
    }

    const recognition = new SpeechRecognition();
    
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      console.log('C7 is listening for trigger phrase...');
    };

    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript.toLowerCase();
      }
      
      console.log('Heard:', transcript);
      
      if (transcript.includes('c7') || transcript.includes('c 7') || transcript.includes('see seven')) {
        activateC7();
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      setTimeout(() => {
        startListeningForTrigger();
      }, 1000);
    };

    recognition.onend = () => {
      setIsListening(false);
      if (!isActive) {
        setTimeout(() => {
          startListeningForTrigger();
        }, 500);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const activateC7 = () => {
    console.log('C7 activated!');
    setIsAwake(true);
    setIsActive(true);
    
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    
    speakText("Hello, this is C7. How can I help you today?");
    
    setTimeout(() => {
      startCommandListening();
    }, 3000);
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      utterance.volume = 0.8;
      
      const voices = speechSynthesis.getVoices();
      const roboticVoice = voices.find(voice => 
        voice.name.includes('Google') || 
        voice.name.includes('Microsoft') ||
        voice.name.includes('Daniel') ||
        voice.name.includes('Alex')
      );
      
      if (roboticVoice) {
        utterance.voice = roboticVoice;
      }
      
      speechSynthesis.speak(utterance);
    }
  };

  const processVideoCommand = (command: string) => {
    setLastCommand(command);
    
    if (command.includes('play all')) {
      speakText("Playing all life updates");
      onVideoAction?.('playAll');
    } else if (command.includes('play my life updates') || command.includes('play my videos') || command.includes('play my updates')) {
      speakText("Playing your life updates");
      onVideoAction?.('playMyUpdates');
    } else if (command.includes('play') && !command.includes('all')) {
      speakText("Playing video");
      onVideoAction?.('play');
    } else if (command.includes('pause')) {
      speakText("Pausing video");
      onVideoAction?.('pause');
    } else if (command.includes('stop')) {
      speakText("Stopping video");
      onVideoAction?.('stop');
    } else if (command.includes('delete')) {
      speakText("Deleting video");
      onVideoAction?.('delete');
    } else if (command.includes('report')) {
      speakText("Reporting content");
      onVideoAction?.('report');
    } else if (command.includes('comment')) {
      speakText("Opening comments");
      onVideoAction?.('comment');
    } else if (command.includes('send emoji')) {
      speakText("Sending emoji");
      onVideoAction?.('sendEmoji');
    } else if (command.includes('send a gift') || command.includes('send gift')) {
      speakText("Sending a gift");
      onVideoAction?.('sendGift');
    } else if (command.includes('request a meet up') || command.includes('request meetup')) {
      speakText("Requesting a meetup");
      onVideoAction?.('requestMeetup');
    } else if (command.includes('add to family contacts') || command.includes('add to family')) {
      speakText("Adding to family contacts");
      onVideoAction?.('addToFamily');
    }
  };

  const startCommandListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript.toLowerCase();
      }
      
      console.log('Command heard:', transcript);
      
      if (transcript.includes('sleep') || transcript.includes('goodbye') || transcript.includes('stop listening')) {
        deactivateC7();
      } else if (transcript.includes('hello') || transcript.includes('hi')) {
        speakText("Hello! I'm here to help you with your life updates.");
      } else if (transcript.includes('help')) {
        speakText("I can help you play videos, pause, stop, comment, send gifts, request meetups, and more. Just tell me what you'd like to do.");
      } else {
        // Process video commands
        processVideoCommand(transcript);
      }
    };

    recognition.onerror = (event: any) => {
      console.error('Command recognition error:', event.error);
    };

    recognition.onend = () => {
      if (isActive) {
        setTimeout(() => {
          startCommandListening();
        }, 500);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const deactivateC7 = () => {
    console.log('C7 deactivated');
    setIsAwake(false);
    setIsActive(false);
    setLastCommand('');
    
    speakText("Goodbye! Say C7 to wake me up again.");
    
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    
    setTimeout(() => {
      startListeningForTrigger();
    }, 2000);
  };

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
