
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import AdminUsersHeader from '@/components/admin/AdminUsersHeader';
import UserFilters from '@/components/admin/UserFilters';
import UsersTable from '@/components/admin/UsersTable';
import UserProfileDialog from '@/components/admin/UserProfileDialog';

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
  const [isDialogOpen, setIsDialogOpen] = useState(false);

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

  const handleViewProfile = (user: any) => {
    setSelectedUser(user);
    setIsDialogOpen(true);
  };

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
      <AdminUsersHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <UserFilters 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          accountFilter={accountFilter}
          setAccountFilter={setAccountFilter}
        />

        <Card className="bg-gray-900 border-purple-400/30">
          <CardHeader>
            <CardTitle className="text-purple-400">All Users ({filteredUsers.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <UsersTable 
              users={filteredUsers}
              onViewProfile={handleViewProfile}
              onPauseUser={handlePauseUser}
              onDeleteUser={handleDeleteUser}
            />
          </CardContent>
        </Card>

        <UserProfileDialog 
          user={selectedUser}
          isOpen={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
        />
      </div>
    </div>
  );
};

export default AdminUsers;
