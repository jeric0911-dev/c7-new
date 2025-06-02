
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const AIMatchesHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-4 mb-6">
      <Button 
        variant="ghost" 
        size="sm" 
        onClick={() => navigate('/event')} 
        className="text-gray-400 hover:text-white p-2"
      >
        <ArrowLeft size={20} />
      </Button>
      <div className="flex-1">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          A.I Matches
        </h1>
        <p className="text-sm text-zinc-50">
          Profiles matching your interests
        </p>
      </div>
    </div>
  );
};

export default AIMatchesHeader;
