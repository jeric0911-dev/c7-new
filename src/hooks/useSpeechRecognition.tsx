
import { useState, useRef, useCallback } from 'react';

interface UseSpeechRecognitionProps {
  onTriggerDetected: () => void;
  onCommandDetected: (command: string) => void;
  isActive: boolean;
}

export const useSpeechRecognition = ({ 
  onTriggerDetected, 
  onCommandDetected, 
  isActive 
}: UseSpeechRecognitionProps) => {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const startListeningForTrigger = useCallback(() => {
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
        onTriggerDetected();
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
  }, [onTriggerDetected, isActive]);

  const startCommandListening = useCallback(() => {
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
      onCommandDetected(transcript);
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
  }, [onCommandDetected, isActive]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }, []);

  return {
    isListening,
    startListeningForTrigger,
    startCommandListening,
    stopListening
  };
};
