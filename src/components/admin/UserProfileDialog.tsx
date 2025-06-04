
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Crown } from 'lucide-react';
import UserActivityChart from './UserActivityChart';

interface User {
  id: string;
  name: string;
  email: string;
  accountType: string;
  status: string;
  eventsCreated: number;
  eventsAttended: string[];
  joinDate: string;
  lastActive: string;
  activity: Array<{
    month: string;
    events: number;
    messages: number;
    connections: number;
  }>;
}

interface UserProfileDialogProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
}

const UserProfileDialog = ({ user, isOpen, onClose }: UserProfileDialogProps) => {
  if (!user) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gray-900 border-purple-400/30 max-w-4xl">
        <DialogHeader>
          <DialogTitle className="text-purple-400">
            User Profile: {user.name}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-white mb-3">User Information</h3>
              <div className="space-y-2 text-sm">
                <p><span className="text-purple-300">ID:</span> {user.id}</p>
                <p><span className="text-purple-300">Email:</span> {user.email}</p>
                <p><span className="text-purple-300">Account Type:</span> 
                  <Badge variant={user.accountType === 'Paid' ? 'default' : 'secondary'} className={`ml-2 ${user.accountType === 'Paid' ? 'bg-green-600' : 'bg-gray-600'}`}>
                    {user.accountType === 'Paid' && <Crown className="h-3 w-3 mr-1" />}
                    {user.accountType}
                  </Badge>
                </p>
                <p><span className="text-purple-300">Status:</span> 
                  <Badge variant={user.status === 'Active' ? 'default' : 'secondary'} className={`ml-2 ${user.status === 'Active' ? 'bg-green-600' : 'bg-yellow-600'}`}>
                    {user.status}
                  </Badge>
                </p>
                <p><span className="text-purple-300">Join Date:</span> {new Date(user.joinDate).toLocaleDateString()}</p>
                <p><span className="text-purple-300">Last Active:</span> {new Date(user.lastActive).toLocaleDateString()}</p>
                <p><span className="text-purple-300">Events Created:</span> {user.eventsCreated}</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-3">Events Attended</h3>
              <div className="space-y-1">
                {user.eventsAttended.map((event: string, index: number) => (
                  <div key={index} className="text-sm text-gray-300 bg-gray-800 px-2 py-1 rounded">
                    {event}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <UserActivityChart activity={user.activity} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UserProfileDialog;
