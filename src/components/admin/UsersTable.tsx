
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { User, Crown, Calendar } from 'lucide-react';
import UserActionButtons from './UserActionButtons';

interface User {
  id: string;
  name: string;
  email: string;
  accountType: string;
  status: string;
  eventsCreated: number;
  joinDate: string;
}

interface UsersTableProps {
  users: User[];
  onViewProfile: (user: User) => void;
  onPauseUser: (userId: string) => void;
  onDeleteUser: (userId: string) => void;
}

const UsersTable = ({ users, onViewProfile, onPauseUser, onDeleteUser }: UsersTableProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-purple-400/30">
          <TableHead className="text-purple-300">User ID</TableHead>
          <TableHead className="text-purple-300">Name</TableHead>
          <TableHead className="text-purple-300">Email</TableHead>
          <TableHead className="text-purple-300">Account Type</TableHead>
          <TableHead className="text-purple-300">Status</TableHead>
          <TableHead className="text-purple-300">Events Created</TableHead>
          <TableHead className="text-purple-300">Join Date</TableHead>
          <TableHead className="text-purple-300">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id} className="border-purple-400/20">
            <TableCell className="font-medium text-purple-400">{user.id}</TableCell>
            <TableCell className="text-white">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                {user.name}
              </div>
            </TableCell>
            <TableCell className="text-gray-300">{user.email}</TableCell>
            <TableCell>
              <Badge variant={user.accountType === 'Paid' ? 'default' : 'secondary'} className={user.accountType === 'Paid' ? 'bg-green-600' : 'bg-gray-600'}>
                {user.accountType === 'Paid' && <Crown className="h-3 w-3 mr-1" />}
                {user.accountType}
              </Badge>
            </TableCell>
            <TableCell>
              <Badge variant={user.status === 'Active' ? 'default' : 'secondary'} className={user.status === 'Active' ? 'bg-green-600' : 'bg-yellow-600'}>
                {user.status}
              </Badge>
            </TableCell>
            <TableCell className="text-gray-300">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {user.eventsCreated}
              </div>
            </TableCell>
            <TableCell className="text-gray-300">
              {new Date(user.joinDate).toLocaleDateString()}
            </TableCell>
            <TableCell>
              <UserActionButtons 
                user={user}
                onViewProfile={onViewProfile}
                onPauseUser={onPauseUser}
                onDeleteUser={onDeleteUser}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default UsersTable;
