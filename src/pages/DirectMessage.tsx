import { useState, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { User, Send, Mic, MicOff, Square, Speaker, Bookmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import FooterNavigation from '@/components/FooterNavigation';
import ProfilePictureModal from '@/components/ProfilePictureModal';

// Extend the Window interface for speech recognition
declare global {
  interface Window {
    webkitSpeechRecognition?: any;
    SpeechRecognition?: any;
  }
}

const DirectMessage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [customMessage, setCustomMessage] = useState('');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [saveCustomMessage, setSaveCustomMessage] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recognitionRef = useRef<any>(null);

  // Example contact data - in real app this would come from props/routing
  const contact = {
    id: '1',
    name: 'Sarah Chen',
    profession: 'Software Developer',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    mission: 'Passionate about creating innovative solutions that bridge the gap between technology and human needs. I believe in building software that makes a meaningful impact on people\'s lives.'
  };

  const presetMessages = [
    {
      id: 1,
      text: "Hi! I'd love to connect and learn more about your work.",
      description: "Friendly introduction"
    },
    {
      id: 2,
      text: "I'm interested in collaborating on a project. Would you be open to discussing?",
      description: "Collaboration inquiry"
    },
    {
      id: 3,
      text: "I saw your profile and would love to grab coffee sometime to chat about our shared interests.",
      description: "Coffee meetup"
    }
  ];

  const handlePresetMessage = (message: string) => {
    console.log('Filling custom message with preset:', message);
    setCustomMessage(message);
  };

  const handleQuickMessage = () => {
    if (savedMessage) {
      setCustomMessage(savedMessage);
      console.log('Loading saved custom message:', savedMessage);
    }
  };

  const handleCustomMessage = () => {
    if (!customMessage.trim()) return;
    
    // Save the custom message if checkbox is checked
    if (saveCustomMessage && customMessage.trim()) {
      setSavedMessage(customMessage);
      console.log('Saved custom message:', customMessage);
      toast({
        title: "Message Saved",
        description: "Your custom message has been saved for quick access.",
      });
    }
    
    console.log('Sending custom message:', customMessage, 'to:', contact.name);
    setCustomMessage('');
    setSaveCustomMessage(false);
    // TODO: Implement message sending functionality
  };

  const startVoiceToText = () => {
    if (!(window as any).webkitSpeechRecognition && !(window as any).SpeechRecognition) {
      alert('Speech recognition is not supported in your browser');
      return;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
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
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white dark pb-24">
      {/* Header */}
      <div className="p-4 sm:p-6 pb-4">
        <div className="flex items-center gap-3 sm:gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Avatar 
              className="w-20 h-20 sm:w-24 sm:h-24 cursor-pointer"
              onClick={() => setIsProfileModalOpen(true)}
            >
              <AvatarImage src={contact.image} alt={contact.name} />
              <AvatarFallback className="bg-muted text-muted-foreground">
                <User size={32} />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                Message to {contact.name}
              </h1>
              <p className="text-gray-400 text-sm">{contact.profession}</p>
              <p className="text-white text-xs mt-1 leading-relaxed break-words">
                {contact.mission}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 pb-6 space-y-6">
        {/* Preset Messages */}
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground text-lg">Quick Messages</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {presetMessages.map((preset) => (
              <Button
                key={preset.id}
                onClick={() => handlePresetMessage(preset.text)}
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
                onClick={handleQuickMessage}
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

        {/* Custom Message */}
        <Card className="bg-card border-border backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-card-foreground text-lg">Custom Message</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Textarea
                placeholder="Write your message here or use voice..."
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="min-h-[100px] sm:min-h-[120px] bg-input border-border text-foreground placeholder-muted-foreground resize-none pr-20"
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
            
            <div className="flex justify-end">
              <Button
                onClick={handleCustomMessage}
                disabled={!customMessage.trim()}
                className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 w-full sm:w-auto"
              >
                <Send size={16} className="mr-2" />
                Send Message
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Profile Picture Modal */}
      <ProfilePictureModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        imageSrc={contact.image}
        name={contact.name}
      />

      {/* Footer Navigation */}
      <FooterNavigation />

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default DirectMessage;
