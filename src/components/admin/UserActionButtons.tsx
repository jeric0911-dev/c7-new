
import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Eye, Pause, Ban } from 'lucide-react';

interface User {
  id: string;
  name: string;
  status: string;
}

interface UserActionButtonsProps {
  user: User;
  onViewProfile: (user: User) => void;
  onPauseUser: (userId: string) => void;
  onDeleteUser: (userId: string) => void;
}

const UserActionButtons = ({ user, onViewProfile, onPauseUser, onDeleteUser }: UserActionButtonsProps) => {
  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => onViewProfile(user)}
        className="border-purple-400 text-purple-400"
      >
        <Eye className="h-4 w-4" />
      </Button>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className={user.status === 'Active' ? 'border-yellow-500 text-yellow-500' : 'border-green-500 text-green-500'}
          >
            <Pause className="h-4 w-4" />
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent className="bg-gray-900 border-purple-400/30">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              {user.status === 'Active' ? 'Pause Account' : 'Reactivate Account'}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-300">
              {user.status === 'Active' 
                ? `Are you sure you want to pause ${user.name}'s account? They will not be able to access the platform while paused.`
                : `Are you sure you want to reactivate ${user.name}'s account? They will regain full access to the platform.`
              }
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-purple-400 text-purple-400">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => onPauseUser(user.id)}
              className={user.status === 'Active' ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-green-600 hover:bg-green-700'}
            >
              {user.status === 'Active' ? 'Pause Account' : 'Reactivate Account'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="border-red-500 text-red-500"
          >
            <Ban className="h-4 w-4" />
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent className="bg-gray-900 border-purple-400/30">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Delete Account</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-300">
              Are you sure you want to permanently delete {user.name}'s account? This action cannot be undone and will remove all their data, events, and connections.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-purple-400 text-purple-400">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => onDeleteUser(user.id)}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete Account
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default UserActionButtons;
