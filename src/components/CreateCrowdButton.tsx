
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { Users, Plus } from 'lucide-react';

const CreateCrowdButton = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isCreating, setIsCreating] = useState(false);

  // Mock authentication and profile check - in real app this would come from auth context
  const isAuthenticated = true;
  const hasCompleteProfile = true;

  const handleCreateCrowd = async () => {
    if (!isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please log in to create an event.",
        variant: "destructive"
      });
      navigate('/login');
      return;
    }

    if (!hasCompleteProfile) {
      toast({
        title: "Complete Your Profile",
        description: "Please complete your profile before creating an event.",
        variant: "destructive"
      });
      navigate('/profile');
      return;
    }

    setIsCreating(true);
    
    // Simulate event creation process
    setTimeout(() => {
      const eventId = `event-${Date.now()}`;
      console.log('Creating event with ID:', eventId);
      
      toast({
        title: "Event Created!",
        description: "Your event has been created successfully.",
      });
      
      // Navigate to event creation page with the event ID
      navigate(`/event/create?eventId=${eventId}`);
      setIsCreating(false);
    }, 1000);
  };

  return (
    <Button
      onClick={handleCreateCrowd}
      disabled={isCreating}
      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg shadow-lg transition-all duration-300 flex items-center gap-2"
    >
      {isCreating ? (
        <>
          <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
          Creating Event...
        </>
      ) : (
        <>
          <Users size={20} />
          <Plus size={16} />
          Create Crowd
        </>
      )}
    </Button>
  );
};

export default CreateCrowdButton;
