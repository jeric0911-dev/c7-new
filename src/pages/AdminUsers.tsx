
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Search, Eye, Crown, User, Calendar, Activity, Pause, Ban } from 'lucide-react';
import C7LinkLogo from '@/components/C7LinkLogo';
import { useToast } from '@/hooks/use-toast';

// Mock users data
const mockUsers = [
  {
    id: 'USR001',
    name: 'John Doe',
    email: 'john.doe@email.com',
    accountType: 'Paid',
    status: 'Active',
    eventsCreated: 3,
    eventsAttended: ['Tech Innovation Summit 2024', 'AI Workshop', 'Startup Pitch Night'],
    joinDate: '2024-01-15',
    lastActive: '2024-06-01',
    activity: [
      { month: 'Jan', events: 1, messages: 23, connections: 5 },
      { month: 'Feb', events: 0, messages: 45, connections: 8 },
      { month: 'Mar', events: 1, messages: 67, connections: 12 },
      { month: 'Apr', events: 0, messages: 34, connections: 6 },
      { month: 'May', events: 1, messages: 78, connections: 15 },
      { month: 'Jun', events: 0, messages: 23, connections: 3 }
    ]
  },
  {
    id: 'USR002',
    name: 'Sarah Smith',
    email: 'sarah.smith@email.com',
    accountType: 'Free',
    status: 'Active',
    eventsCreated: 1,
    eventsAttended: ['Healthcare Professionals Network'],
    joinDate: '2024-02-20',
    lastActive: '2024-05-28',
    activity: [
      { month: 'Feb', events: 0, messages: 12, connections: 2 },
      { month: 'Mar', events: 1, messages: 34, connections: 7 },
      { month: 'Apr', events: 0, messages: 28, connections: 4 },
      { month: 'May', events: 0, messages: 45, connections: 9 },
      { month: 'Jun', events: 0, messages: 15, connections: 1 }
    ]
  },
  {
    id: 'USR003',
    name: 'Mike Johnson',
    email: 'mike.johnson@email.com',
    accountType: 'Paid',
    status: 'Paused',
    eventsCreated: 5,
    eventsAttended: ['Digital Marketing Expo', 'Tech Innovation Summit 2024', 'Business Networking', 'Startup Pitch Night', 'AI Workshop'],
    joinDate: '2023-11-10',
    lastActive: '2024-06-02',
    activity: [
      { month: 'Jan', events: 2, messages: 89, connections: 18 },
      { month: 'Feb', events: 1, messages: 67, connections: 14 },
      { month: 'Mar', events: 0, messages: 45, connections: 8 },
      { month: 'Apr', events: 1, messages: 78, connections: 22 },
      { month: 'May', events: 1, messages: 92, connections: 26 },
      { month: 'Jun', events: 0, messages: 34, connections: 5 }
    ]
  }
];

const AdminUsers = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [accountFilter, setAccountFilter] = useState('all');
  const [users, setUsers] = useState(mockUsers);

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('adminAuthenticated');
    if (!isAuthenticated) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = accountFilter === 'all' || 
                         user.accountType.toLowerCase() === accountFilter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const handlePauseUser = (userId: string) => {
    setUsers(prevUsers => 
      prevUsers.map(user => 
        user.id === userId 
          ? { ...user, status: user.status === 'Active' ? 'Paused' : 'Active' }
          : user
      )
    );
    
    const user = users.find(u => u.id === userId);
    const newStatus = user?.status === 'Active' ? 'Paused' : 'Active';
    
    toast({
      title: `Account ${newStatus}`,
      description: `User ${user?.name} account has been ${newStatus.toLowerCase()}.`,
    });
  };

  const handleDeleteUser = (userId: string) => {
    const user = users.find(u => u.id === userId);
    setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
    
    toast({
      title: "Account Deleted",
      description: `User ${user?.name} has been permanently deleted.`,
      variant: "destructive"
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white">
      {/* Header */}
      <div className="border-b border-purple-400/30 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <C7LinkLogo size="sm" />
              <h1 className="text-xl font-bold text-purple-400">Users Management</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" onClick={() => navigate('/admin/dashboard')} className="border-purple-400 text-purple-400">
                Back to Dashboard
              </Button>
              <Button variant="outline" onClick={() => navigate('/admin/events')} className="border-purple-400 text-purple-400">
                Manage Events
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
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
            <div className="flex gap-2">
              <Button
                variant={accountFilter === 'all' ? 'default' : 'outline'}
                onClick={() => setAccountFilter('all')}
                className={accountFilter === 'all' ? 'bg-purple-600' : 'border-purple-400 text-purple-400'}
              >
                All Users
              </Button>
              <Button
                variant={accountFilter === 'paid' ? 'default' : 'outline'}
                onClick={() => setAccountFilter('paid')}
                className={accountFilter === 'paid' ? 'bg-purple-600' : 'border-purple-400 text-purple-400'}
              >
                Paid
              </Button>
              <Button
                variant={accountFilter === 'free' ? 'default' : 'outline'}
                onClick={() => setAccountFilter('free')}
                className={accountFilter === 'free' ? 'bg-purple-600' : 'border-purple-400 text-purple-400'}
              >
                Free
              </Button>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <Card className="bg-gray-900 border-purple-400/30">
          <CardHeader>
            <CardTitle className="text-purple-400">All Users ({filteredUsers.length})</CardTitle>
          </CardHeader>
          <CardContent>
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
                {filteredUsers.map((user) => (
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
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedUser(user)}
                              className="border-purple-400 text-purple-400"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="bg-gray-900 border-purple-400/30 max-w-4xl">
                            <DialogHeader>
                              <DialogTitle className="text-purple-400">
                                User Profile: {selectedUser?.name}
                              </DialogTitle>
                            </DialogHeader>
                            {selectedUser && (
                              <div className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                  <div>
                                    <h3 className="font-semibold text-white mb-3">User Information</h3>
                                    <div className="space-y-2 text-sm">
                                      <p><span className="text-purple-300">ID:</span> {selectedUser.id}</p>
                                      <p><span className="text-purple-300">Email:</span> {selectedUser.email}</p>
                                      <p><span className="text-purple-300">Account Type:</span> 
                                        <Badge variant={selectedUser.accountType === 'Paid' ? 'default' : 'secondary'} className={`ml-2 ${selectedUser.accountType === 'Paid' ? 'bg-green-600' : 'bg-gray-600'}`}>
                                          {selectedUser.accountType === 'Paid' && <Crown className="h-3 w-3 mr-1" />}
                                          {selectedUser.accountType}
                                        </Badge>
                                      </p>
                                      <p><span className="text-purple-300">Status:</span> 
                                        <Badge variant={selectedUser.status === 'Active' ? 'default' : 'secondary'} className={`ml-2 ${selectedUser.status === 'Active' ? 'bg-green-600' : 'bg-yellow-600'}`}>
                                          {selectedUser.status}
                                        </Badge>
                                      </p>
                                      <p><span className="text-purple-300">Join Date:</span> {new Date(selectedUser.joinDate).toLocaleDateString()}</p>
                                      <p><span className="text-purple-300">Last Active:</span> {new Date(selectedUser.lastActive).toLocaleDateString()}</p>
                                      <p><span className="text-purple-300">Events Created:</span> {selectedUser.eventsCreated}</p>
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <h3 className="font-semibold text-white mb-3">Events Attended</h3>
                                    <div className="space-y-1">
                                      {selectedUser.eventsAttended.map((event: string, index: number) => (
                                        <div key={index} className="text-sm text-gray-300 bg-gray-800 px-2 py-1 rounded">
                                          {event}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                                
                                <div>
                                  <h3 className="font-semibold text-white mb-4">User Activity Graph</h3>
                                  <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={selectedUser.activity}>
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
                                      <Bar dataKey="events" fill="#8B5CF6" name="Events" />
                                      <Bar dataKey="messages" fill="#06B6D4" name="Messages" />
                                      <Bar dataKey="connections" fill="#10B981" name="Connections" />
                                    </BarChart>
                                  </ResponsiveContainer>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>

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
                                onClick={() => handlePauseUser(user.id)}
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
                                onClick={() => handleDeleteUser(user.id)}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Delete Account
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminUsers;
