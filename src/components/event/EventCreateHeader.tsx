
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EventCreateHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6 pb-4">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" onClick={() => navigate('/event')} className="text-gray-400 hover:text-white p-2">
          <ArrowLeft size={24} />
        </Button>
        <div className="relative">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Create Event
          </h1>
          <p className="text-gray-400 text-sm">
            Set up your new event
          </p>
        </div>
      </div>
    </div>
  );
};

export default EventCreateHeader;
