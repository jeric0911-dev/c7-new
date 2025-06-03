
import { useCallback } from 'react';

export const useSpeechSynthesis = () => {
  const speakText = useCallback((text: string) => {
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
  }, []);

  return { speakText };
};
