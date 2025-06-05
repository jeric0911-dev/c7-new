import { useState, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Send, Mic, MicOff, Square, Speaker } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

interface CustomMessageFormProps {
  customMessage: string;
  setCustomMessage: (message: string) => void;
  selectedDate?: Date;
  selectedTime: string;
  selectedLocation: string;
  saveCustomMessage: boolean;
  setSaveCustomMessage: (save: boolean) => void;
  onSendMessage: () => void;
  contactName: string;
}

const CustomMessageForm = ({
  customMessage,
  setCustomMessage,
  selectedDate,
  selectedTime,
  selectedLocation,
  saveCustomMessage,
  setSaveCustomMessage,
  onSendMessage,
  contactName
}: CustomMessageFormProps) => {
  const { toast } = useToast();
  const [isRecording, setIsRecording] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recognitionRef = useRef<any>(null);

  const generateMeetupMessage = () => {
    let message = customMessage;
    
    if (selectedDate || selectedTime || selectedLocation) {
      message += '\n\nMeetup Details:';
      
      if (selectedDate) {
        message += `\nDate: ${format(selectedDate, 'PPPP')}`;
      }
      
      if (selectedTime) {
        const displayTime = new Date(`2000-01-01T${selectedTime}`).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });
        message += `\nTime: ${displayTime}`;
      }
      
      if (selectedLocation) {
        message += `\nLocation: ${selectedLocation}`;
      }
    }
    
    return message;
  };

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
      setCustomMessage(transcript);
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
    <Card className="bg-card border-border backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-card-foreground text-lg">Custom Meetup Request</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative">
          <Textarea
            placeholder="Write your meetup request here or use voice..."
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            maxLength={200}
            className="min-h-[100px] sm:min-h-[120px] bg-input border-2 border-purple-500 text-foreground placeholder-muted-foreground resize-none pr-20"
            rows={4}
          />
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
        </div>
        
        {/* Message limits note */}
        <div className="text-xs text-muted-foreground space-y-1">
          <div>Text messages: {customMessage.length}/200 characters</div>
          <div>Audio messages: 2 minute limit</div>
        </div>
        
        {isListening && (
          <div className="text-xs text-purple-400 flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
            Listening... Speak now
          </div>
        )}
        {isRecording && (
          <div className="text-xs text-purple-400 flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
            Recording audio message...
          </div>
        )}
        
        {/* Save Custom Message Checkbox */}
        <div className="flex items-center space-x-2">
          <Checkbox
            id="save-message"
            checked={saveCustomMessage}
            onCheckedChange={(checked) => setSaveCustomMessage(checked as boolean)}
            className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
          />
          <label
            htmlFor="save-message"
            className="text-sm font-medium text-foreground cursor-pointer"
          >
            Save this custom message for quick access
          </label>
        </div>
        
        {/* Preview of final message */}
        {(selectedDate || selectedTime || selectedLocation) && (
          <div className="p-3 bg-secondary/10 rounded-md border border-border">
            <p className="text-xs text-muted-foreground mb-2">Message Preview:</p>
            <p className="text-sm text-foreground whitespace-pre-line">{generateMeetupMessage()}</p>
          </div>
        )}
        
        <div className="flex justify-end">
          <Button
            onClick={onSendMessage}
            disabled={!customMessage.trim()}
            className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 w-full sm:w-auto"
          >
            <Send size={16} className="mr-2" />
            Send Request
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CustomMessageForm;
