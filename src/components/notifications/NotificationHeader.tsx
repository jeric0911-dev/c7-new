
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const NotificationHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="p-4 sm:p-6 pb-4">
      <div className="flex items-center gap-3 sm:gap-4 mb-6">
        <Button variant="ghost" onClick={() => navigate('/')} className="text-gray-400 hover:text-white p-2">
          <ArrowLeft size={24} />
        </Button>
        <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          Notifications
        </h1>
      </div>
    </div>
  );
};

export default NotificationHeader;
