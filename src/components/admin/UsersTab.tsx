
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Search, Eye, Pause, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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

interface UsersTabProps {
  users: User[];
  onUpdateUsers: (users: User[]) => void;
}

const UsersTab = ({ users, onUpdateUsers }: UsersTabProps) => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [accountFilter, setAccountFilter] = useState('all');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = accountFilter === 'all' || 
                         user.accountType.toLowerCase() === accountFilter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const handleViewProfile = (user: User) => {
    setSelectedUser(user);
    setIsDialogOpen(true);
  };

  const handlePauseUser = (userId: string) => {
    const updatedUsers = users.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'Active' ? 'Paused' : 'Active' }
        : user
    );
    onUpdateUsers(updatedUsers);
    
    const user = users.find(u => u.id === userId);
    const newStatus = user?.status === 'Active' ? 'Paused' : 'Active';
    
    toast({
      title: `Account ${newStatus}`,
      description: `User ${user?.name} account has been ${newStatus.toLowerCase()}.`,
    });
  };

  const handleDeleteUser = (userId: string) => {
    const user = users.find(u => u.id === userId);
    const updatedUsers = users.filter(user => user.id !== userId);
    onUpdateUsers(updatedUsers);
    
    toast({
      title: "Account Deleted",
      description: `User ${user?.name} has been permanently deleted.`,
      variant: "destructive"
    });
  };

  return (
    <div className="space-y-6">
      {/* User Filters */}
      <div className="mb-6">
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-purple-400 bg-gray-900 text-white"
            />
          </div>
          <select
            value={accountFilter}
            onChange={(e) => setAccountFilter(e.target.value)}
            className="px-4 py-2 bg-gray-900 border border-purple-400 rounded text-white"
          >
            <option value="all">All Accounts</option>
            <option value="paid">Paid</option>
            <option value="free">Free</option>
          </select>
        </div>
      </div>

      <Card className="bg-gray-900 border-purple-400/30">
        <CardHeader>
          <CardTitle className="text-purple-400">All Users ({filteredUsers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-purple-400/30">
                  <th className="text-left py-3 px-4 text-purple-300">User ID</th>
                  <th className="text-left py-3 px-4 text-purple-300">Name</th>
                  <th className="text-left py-3 px-4 text-purple-300">Email</th>
                  <th className="text-left py-3 px-4 text-purple-300">Account</th>
                  <th className="text-left py-3 px-4 text-purple-300">Status</th>
                  <th className="text-left py-3 px-4 text-purple-300">Events</th>
                  <th className="text-left py-3 px-4 text-purple-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-purple-400/20">
                    <td className="py-3 px-4 font-medium text-purple-400">{user.id}</td>
                    <td className="py-3 px-4 text-white">{user.name}</td>
                    <td className="py-3 px-4 text-gray-300">{user.email}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        user.accountType === 'Paid' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {user.accountType}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        user.status === 'Active' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-300">{user.eventsCreated}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewProfile(user)}
                          className="border-purple-400 text-purple-400"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePauseUser(user.id)}
                          className={`border-yellow-400 text-yellow-400 ${
                            user.status === 'Paused' ? 'bg-yellow-400/10' : ''
                          }`}
                        >
                          <Pause className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteUser(user.id)}
                          className="border-red-400 text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* User Profile Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-gray-900 border-purple-400/30 max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-purple-400">
              User Profile: {selectedUser?.name}
            </DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-white mb-2">User Information</h3>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-purple-300">ID:</span> {selectedUser.id}</p>
                    <p><span className="text-purple-300">Email:</span> {selectedUser.email}</p>
                    <p><span className="text-purple-300">Account Type:</span> {selectedUser.accountType}</p>
                    <p><span className="text-purple-300">Status:</span> {selectedUser.status}</p>
                    <p><span className="text-purple-300">Join Date:</span> {selectedUser.joinDate}</p>
                    <p><span className="text-purple-300">Last Active:</span> {selectedUser.lastActive}</p>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">Events Attended</h3>
                  <div className="space-y-1 text-sm">
                    {selectedUser.eventsAttended.map((event: string, index: number) => (
                      <p key={index} className="text-gray-300">• {event}</p>
                    ))}
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-white mb-4">User Activity</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={selectedUser.activity}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1F2937', 
                        border: '1px solid #7C3AED',
                        borderRadius: '8px',
                        color: '#fff'
                      }} 
                    />
                    <Line type="monotone" dataKey="events" stroke="#8B5CF6" strokeWidth={2} name="Events" />
                    <Line type="monotone" dataKey="messages" stroke="#06B6D4" strokeWidth={2} name="Messages" />
                    <Line type="monotone" dataKey="connections" stroke="#10B981" strokeWidth={2} name="Connections" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UsersTab;
