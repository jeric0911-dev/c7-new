
import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Square, Speaker } from 'lucide-react';

interface VoiceControlsProps {
  onTranscriptUpdate: (message: string) => void;
}

const VoiceControls = ({ onTranscriptUpdate }: VoiceControlsProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recognitionRef = useRef<any>(null);

  const startVoiceToText = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in your browser');
      return;
    }

    const recognition = new SpeechRecognition();
    
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      console.log('Voice recognition started');
    };

    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      onTranscriptUpdate(transcript);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
      console.log('Voice recognition ended');
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const stopVoiceToText = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const startAudioRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const audioChunks: BlobPart[] = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
        console.log('Audio recorded:', audioBlob);
        // TODO: Handle audio message sending
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsRecording(true);
      console.log('Audio recording started');
    } catch (error) {
      console.error('Error starting audio recording:', error);
      alert('Could not access microphone');
    }
  };

  const stopAudioRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      console.log('Audio recording stopped');
    }
  };

  return (
    <>
      <div className="absolute top-2 right-2 flex gap-2">
        <Button
          onClick={isListening ? stopVoiceToText : startVoiceToText}
          variant="ghost"
          size="sm"
          className={`p-2 ${isListening ? 'bg-purple-700 hover:bg-purple-800' : 'bg-purple-600 hover:bg-purple-700'} text-white`}
          title={isListening ? "Stop voice to text" : "Start voice to text"}
        >
          {isListening ? <MicOff size={16} /> : <Mic size={16} />}
        </Button>
        <Button
          onClick={isRecording ? stopAudioRecording : startAudioRecording}
          variant="ghost"
          size="sm"
          className={`p-2 ${isRecording ? 'bg-purple-800 hover:bg-purple-900 animate-pulse' : 'bg-purple-600 hover:bg-purple-700'} text-white`}
          title={isRecording ? "Stop audio recording" : "Record audio message"}
        >
          {isRecording ? <Square size={16} /> : <Speaker size={16} />}
        </Button>
      </div>
      
      {isListening && (
        <div className="text-xs text-purple-400 flex items-center gap-2 mt-2">
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
          Listening... Speak now
        </div>
      )}
      {isRecording && (
        <div className="text-xs text-purple-400 flex items-center gap-2 mt-2">
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
          Recording audio message...
        </div>
      )}
    </>
  );
};

export default VoiceControls;
