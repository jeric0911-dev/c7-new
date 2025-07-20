
import { RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EventActionButtonsProps {
  activeButton: 'crowd' | 'ai-match';
  onCrowdClick: () => void;
  onAiMatchClick: () => void;
}

const EventActionButtons = ({ activeButton, onCrowdClick, onAiMatchClick }: EventActionButtonsProps) => {
  return (
    <div className="space-y-4 mb-8 px-4 sm:px-6">
      {/* Crowd and AI Match Buttons */}
      <div className="flex gap-4 max-w-md mx-auto">
        <Button 
          variant="outline" 
          onClick={onCrowdClick} 
          className={`flex-1 py-4 text-lg font-semibold flex items-center justify-center gap-2 rounded-2xl ${
            activeButton === 'crowd' 
              ? 'bg-purple-600/20 text-white hover:bg-purple-600/30 border-purple-400' 
              : 'bg-purple-600/20 text-white hover:bg-purple-600/30 border-purple-400'
          }`}
        >
          <RefreshCcw size={20} />
          CROWD
        </Button>
        
        <Button 
          variant="outline" 
          onClick={onAiMatchClick} 
          className={`flex-1 py-4 text-lg font-normal flex items-center justify-center gap-2 rounded-2xl ${
            activeButton === 'ai-match' 
              ? 'bg-transparent text-white hover:bg-cyan-950/20 border-cyan-400' 
              : 'bg-transparent text-white hover:bg-cyan-950/20 border-cyan-400'
          }`}
        >
          <RefreshCcw size={20} className="text-white" />
          A.I Match
        </Button>
      </div>
    </div>
  );
};

export default EventActionButtons;
