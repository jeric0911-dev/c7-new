
import { RefreshCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EventActionButtonsProps {
  activeButton: 'crowd' | 'ai-match';
  onCrowdClick: () => void;
  onAiMatchClick: () => void;
}

const EventActionButtons = ({ activeButton, onCrowdClick, onAiMatchClick }: EventActionButtonsProps) => {
  return (
    <div className="space-y-4 mb-8 px-6">
      {/* Crowd and AI Match Buttons */}
      <div className="flex gap-3">
        <Button 
          variant="outline" 
          onClick={onCrowdClick} 
          className={`flex-1 border-purple-400 py-4 text-lg font-semibold flex items-center gap-2 ${
            activeButton === 'crowd' 
              ? 'bg-purple-900 text-white hover:bg-purple-800 border-purple-400' 
              : 'bg-purple-900 text-white hover:bg-purple-800 border-purple-400'
          }`}
        >
          <RefreshCcw size={20} />
          CROWD
        </Button>
        
        <Button 
          variant="outline" 
          onClick={onAiMatchClick} 
          className={`flex-1 py-4 text-lg font-light flex items-center gap-2 ${
            activeButton === 'ai-match' 
              ? 'bg-transparent text-white hover:bg-purple-950/20 border-purple-500' 
              : 'bg-transparent text-white hover:bg-purple-950/20 border-purple-500'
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
