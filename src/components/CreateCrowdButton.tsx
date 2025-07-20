
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { Users, Plus } from 'lucide-react';

const CreateCrowdButton = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isCreating, setIsCreating] = useState(false);

  // Check if user is authenticated and has admin privileges
  const isAuthenticated = () => {
    const adminAuthenticated = localStorage.getItem('adminAuthenticated');
    const adminType = localStorage.getItem('adminType');

    // Return true only if user is a master admin or regular admin
    return adminAuthenticated === 'true' && (adminType === 'master' || adminType === 'regular');
  };

  const hasCompleteProfile = true;

  const handleCreateCrowd = async () => {
    if (!isAuthenticated()) {
      // Show access denied message for non-admin users
      toast({
        title: "Access Denied",
        description: "Only administrators can create events. Please contact an admin for assistance.",
        variant: "destructive"
      });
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
