
import { useState, useRef } from 'react';
import { Edit3, Check, X, Mic, MicOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import ProfileMatchCounter from './ProfileMatchCounter';

interface SearchCriteriaEditorProps {
  matchedProfilesCount: number;
  onSearchUpdate: (criteria: string) => void;
}

const SearchCriteriaEditor = ({ matchedProfilesCount, onSearchUpdate }: SearchCriteriaEditorProps) => {
  const { toast } = useToast();
  const [isEditingCriteria, setIsEditingCriteria] = useState(false);
  const [searchCriteria, setSearchCriteria] = useState("designer, creative, AI, technology, entrepreneur, product strategy");
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const handleUpdateCriteria = () => {
    setIsEditingCriteria(false);
    // Call the parent's search update function
    onSearchUpdate(searchCriteria);
    toast({
      title: "Search Updated",
      description: "Your AI matching criteria has been updated successfully."
    });
  };

  const handleCancelEdit = () => {
    setIsEditingCriteria(false);
    // Reset to the last applied criteria
    setSearchCriteria("designer, creative, AI, technology, entrepreneur, product strategy");
  };

  const startVoiceToText = () => {
    if (!window.webkitSpeechRecognition && !window.SpeechRecognition) {
      toast({
        title: "Not Supported",
        description: "Speech recognition is not supported in your browser.",
        variant: "destructive"
      });
      return;
    }

    const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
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
      setSearchCriteria(transcript);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      toast({
        title: "Voice Recognition Error",
        description: "There was an error with voice recognition. Please try again.",
        variant: "destructive"
      });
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

  return (
    <>
      {!isEditingCriteria ? (
        <div className="mb-6">
          <Button
            onClick={() => setIsEditingCriteria(true)}
            className="bg-purple-800 hover:bg-purple-700 text-white rounded-full px-6 py-2"
          >
            <Edit3 size={14} className="mr-2" />
            Update Who are you looking to meet
          </Button>

          <ProfileMatchCounter count={matchedProfilesCount} />
        </div>
      ) : (
        <div className="bg-card/20 border border-border rounded-lg p-4 mb-6">
          <div className="space-y-2">
            <div className="relative">
              <Textarea
                value={searchCriteria}
                onChange={e => setSearchCriteria(e.target.value)}
                placeholder="Enter keywords, skills, or passions you're looking for..."
                className="bg-input border-border text-foreground placeholder-muted-foreground text-xs min-h-[60px] pr-12"
              />
              {/* <Button 
                onClick={isListening ? stopVoiceToText : startVoiceToText} 
                variant="ghost" 
                size="sm" 
                className={`absolute top-2 right-2 p-2 ${isListening ? 'bg-purple-700 hover:bg-purple-800' : 'bg-purple-600 hover:bg-purple-700'} text-white`} 
                title={isListening ? "Stop voice to text" : "Start voice to text"}
              >
                {isListening ? <MicOff size={12} /> : <Mic size={12} />}
              </Button> */}
            </div>
            {isListening && (
              <div className="text-xs text-purple-400 flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                Listening... Speak now
              </div>
            )}
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={handleUpdateCriteria}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                <Check size={12} className="mr-1" />
                Update
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleCancelEdit}
                className="bg-secondary border-border text-secondary-foreground hover:bg-accent"
              >
                <X size={12} className="mr-1" />
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SearchCriteriaEditor;
