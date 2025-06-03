
import { useCallback } from 'react';
import { useSpeechSynthesis } from './useSpeechSynthesis';

interface UseC7CommandsProps {
  onVideoAction?: (action: string, data?: any) => void;
  onDeactivate: () => void;
}

export const useC7Commands = ({ onVideoAction, onDeactivate }: UseC7CommandsProps) => {
  const { speakText } = useSpeechSynthesis();

  const processVideoCommand = useCallback((command: string) => {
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
  }, [speakText, onVideoAction]);

  const handleCommand = useCallback((command: string) => {
    if (command.includes('sleep') || command.includes('goodbye') || command.includes('stop listening')) {
      onDeactivate();
    } else if (command.includes('hello') || command.includes('hi')) {
      speakText("Hello! I'm here to help you with your life updates.");
    } else if (command.includes('help')) {
      speakText("I can help you play videos, pause, stop, comment, send gifts, request meetups, and more. Just tell me what you'd like to do.");
    } else {
      processVideoCommand(command);
    }
  }, [speakText, processVideoCommand, onDeactivate]);

  return { handleCommand };
};
