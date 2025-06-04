import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Users, Calendar, MessageSquare, Video, DollarSign, Activity, UserPlus, Search, Heart, FileText, MapPin, Download, Eye, Pause, Trash2 } from 'lucide-react';
import C7LinkLogo from '@/components/C7LinkLogo';
import { useToast } from '@/hooks/use-toast';

// Mock data - in a real app, this would come from your backend
const mockOverallData = {
  eventsCreated: 156,
  totalUsers: 2847,
  contactsAdded: 8934,
  aiMatches: 1456,
  usersAddedToContacts: 3421,
  newsPosts: 89,
  messagesSent: 15673,
  acceptedMeetups: 789,
  videosUploaded: 1234,
  videoPlays: 45672,
  directMeetupRequests: 567,
  paidUsers: 489
};

const mockUsageData = [
  { month: 'Jan', users: 400, events: 24, messages: 1200 },
  { month: 'Feb', users: 500, events: 30, messages: 1400 },
  { month: 'Mar', users: 600, events: 35, messages: 1600 },
  { month: 'Apr', users: 750, events: 42, messages: 1800 },
  { month: 'May', users: 900, events: 48, messages: 2000 },
  { month: 'Jun', users: 1100, events: 55, messages: 2400 }
];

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

// Mock events data
const mockEvents = [
  {
    id: 'EVT001',
    name: 'Tech Innovation Summit 2024',
    location: 'San Francisco, CA',
    date: '2024-06-15',
    users: 245,
    qrCode: '/api/qr/EVT001.jpg',
    overhead: '/uploads/summit-slide.jpg',
    activity: [
      { time: '09:00', checkins: 12 },
      { time: '10:00', checkins: 45 },
      { time: '11:00', checkins: 78 },
      { time: '12:00', checkins: 92 },
      { time: '13:00', checkins: 156 },
      { time: '14:00', checkins: 203 },
      { time: '15:00', checkins: 245 }
    ]
  },
  {
    id: 'EVT002',
    name: 'Healthcare Professionals Network',
    location: 'New York, NY',
    date: '2024-06-20',
    users: 189,
    qrCode: '/api/qr/EVT002.jpg',
    overhead: '/uploads/health-slide.jpg',
    activity: [
      { time: '08:00', checkins: 8 },
      { time: '09:00', checkins: 34 },
      { time: '10:00', checkins: 67 },
      { time: '11:00', checkins: 98 },
      { time: '12:00', checkins: 134 },
      { time: '13:00', checkins: 165 },
      { time: '14:00', checkins: 189 }
    ]
  },
  {
    id: 'EVT003',
    name: 'Digital Marketing Expo',
    location: 'Austin, TX',
    date: '2024-06-25',
    users: 312,
    qrCode: '/api/qr/EVT003.jpg',
    overhead: '/uploads/marketing-slide.jpg',
    activity: [
      { time: '09:00', checkins: 18 },
      { time: '10:00', checkins: 56 },
      { time: '11:00', checkins: 123 },
      { time: '12:00', checkins: 187 },
      { time: '13:00', checkins: 234 },
      { time: '14:00', checkins: 278 },
      { time: '15:00', checkins: 312 }
    ]
  }
];

const mockAccountBalance = 489 * 7.99;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Users state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [accountFilter, setAccountFilter] = useState('all');
  const [users, setUsers] = useState(mockUsers);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Events state
  const [eventSearchTerm, setEventSearchTerm] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('adminAuthenticated');
    if (!isAuthenticated) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    navigate('/admin/login');
  };

  // Users functionality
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

  // Events functionality
  const filteredEvents = mockEvents.filter(event =>
    event.name.toLowerCase().includes(eventSearchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(eventSearchTerm.toLowerCase())
  );

  const handleDownloadQR = (eventId: string) => {
    console.log(`Downloading QR code for event: ${eventId}`);
  };

  const StatCard = ({ title, value, icon: Icon, subtitle }: { title: string; value: string | number; icon: any; subtitle?: string }) => (
    <Card className="bg-gray-900 border-purple-400/30">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-purple-300">{title}</p>
            <p className="text-2xl font-bold text-white">{value.toLocaleString()}</p>
            {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
          </div>
          <Icon className="h-8 w-8 text-purple-400" />
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white">
      {/* Header */}
      <div className="border-b border-purple-400/30 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <C7LinkLogo size="sm" />
              <h1 className="text-xl font-bold text-purple-400">Admin CMS Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="destructive" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-gray-900 border-purple-400/30">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Total Users" value={mockOverallData.totalUsers} icon={Users} />
              <StatCard title="Events Created" value={mockOverallData.eventsCreated} icon={Calendar} />
              <StatCard title="Messages Sent" value={mockOverallData.messagesSent} icon={MessageSquare} />
              <StatCard title="Paid Users" value={mockOverallData.paidUsers} icon={DollarSign} subtitle={`${((mockOverallData.paidUsers / mockOverallData.totalUsers) * 100).toFixed(1)}% conversion`} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Contacts Added" value={mockOverallData.contactsAdded} icon={UserPlus} />
              <StatCard title="AI Matches" value={mockOverallData.aiMatches} icon={Search} />
              <StatCard title="Accepted Meetups" value={mockOverallData.acceptedMeetups} icon={Heart} />
              <StatCard title="Videos Uploaded" value={mockOverallData.videosUploaded} icon={Video} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Video Plays" value={mockOverallData.videoPlays} icon={Activity} />
              <StatCard title="News Posts" value={mockOverallData.newsPosts} icon={FileText} />
              <StatCard title="Meetup Requests" value={mockOverallData.directMeetupRequests} icon={MessageSquare} />
              <StatCard title="Users in Contacts" value={mockOverallData.usersAddedToContacts} icon={Users} />
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card className="bg-gray-900 border-purple-400/30">
              <CardHeader>
                <CardTitle className="text-purple-400">App Usage Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={mockUsageData}>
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
                    <Line type="monotone" dataKey="users" stroke="#8B5CF6" strokeWidth={2} name="Users" />
                    <Line type="monotone" dataKey="events" stroke="#06B6D4" strokeWidth={2} name="Events" />
                    <Line type="monotone" dataKey="messages" stroke="#10B981" strokeWidth={2} name="Messages" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-900 border-purple-400/30">
                <CardHeader>
                  <CardTitle className="text-purple-400">User Activity Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={mockUsageData}>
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
                      <Bar dataKey="users" fill="#8B5CF6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-purple-400/30">
                <CardHeader>
                  <CardTitle className="text-purple-400">User Type Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Free Users', value: mockOverallData.totalUsers - mockOverallData.paidUsers, fill: '#6B7280' },
                          { name: 'Paid Users', value: mockOverallData.paidUsers, fill: '#8B5CF6' }
                        ]}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        dataKey="value"
                        label
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1F2937', 
                          border: '1px solid #7C3AED',
                          borderRadius: '8px',
                          color: '#fff'
                        }} 
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="revenue" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gray-900 border-purple-400/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-purple-300">Total Revenue</p>
                      <p className="text-3xl font-bold text-green-400">${mockAccountBalance.toFixed(2)}</p>
                      <p className="text-xs text-gray-400">From {mockOverallData.paidUsers} paid accounts</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-purple-400/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-purple-300">Monthly Recurring</p>
                      <p className="text-3xl font-bold text-blue-400">${(mockOverallData.paidUsers * 7.99).toFixed(2)}</p>
                      <p className="text-xs text-gray-400">Per month at $7.99/user</p>
                    </div>
                    <Activity className="h-8 w-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-purple-400/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-purple-300">Conversion Rate</p>
                      <p className="text-3xl font-bold text-yellow-400">{((mockOverallData.paidUsers / mockOverallData.totalUsers) * 100).toFixed(1)}%</p>
                      <p className="text-xs text-gray-400">{mockOverallData.paidUsers} of {mockOverallData.totalUsers} users</p>
                    </div>
                    <Users className="h-8 w-8 text-yellow-400" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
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
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            {/* Events Search and Filters */}
            <div className="mb-6">
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search events by name or location..."
                    value={eventSearchTerm}
                    onChange={(e) => setEventSearchTerm(e.target.value)}
                    className="pl-10 border-purple-400 bg-gray-900 text-white"
                  />
                </div>
              </div>
            </div>

            {/* Events Table */}
            <Card className="bg-gray-900 border-purple-400/30">
              <CardHeader>
                <CardTitle className="text-purple-400">All Events ({filteredEvents.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-purple-400/30">
                        <th className="text-left py-3 px-4 text-purple-300">Event ID</th>
                        <th className="text-left py-3 px-4 text-purple-300">Name</th>
                        <th className="text-left py-3 px-4 text-purple-300">Location</th>
                        <th className="text-left py-3 px-4 text-purple-300">Date</th>
                        <th className="text-left py-3 px-4 text-purple-300">Users</th>
                        <th className="text-left py-3 px-4 text-purple-300">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredEvents.map((event) => (
                        <tr key={event.id} className="border-b border-purple-400/20">
                          <td className="py-3 px-4 font-medium text-purple-400">{event.id}</td>
                          <td className="py-3 px-4 text-white">{event.name}</td>
                          <td className="py-3 px-4 text-gray-300">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {event.location}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-gray-300">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(event.date).toLocaleDateString()}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-gray-300">
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {event.users}
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setSelectedEvent(event)}
                                    className="border-purple-400 text-purple-400"
                                  >
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="bg-gray-900 border-purple-400/30 max-w-4xl">
                                  <DialogHeader>
                                    <DialogTitle className="text-purple-400">
                                      Event Details: {selectedEvent?.name}
                                    </DialogTitle>
                                  </DialogHeader>
                                  {selectedEvent && (
                                    <div className="space-y-6">
                                      <div className="grid grid-cols-2 gap-4">
                                        <div>
                                          <h3 className="font-semibold text-white mb-2">Event Information</h3>
                                          <div className="space-y-2 text-sm">
                                            <p><span className="text-purple-300">ID:</span> {selectedEvent.id}</p>
                                            <p><span className="text-purple-300">Location:</span> {selectedEvent.location}</p>
                                            <p><span className="text-purple-300">Date:</span> {new Date(selectedEvent.date).toLocaleDateString()}</p>
                                            <p><span className="text-purple-300">Total Users:</span> {selectedEvent.users}</p>
                                          </div>
                                        </div>
                                        <div>
                                          <h3 className="font-semibold text-white mb-2">Downloads</h3>
                                          <div className="space-y-2">
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              onClick={() => handleDownloadQR(selectedEvent.id)}
                                              className="w-full border-purple-400 text-purple-400"
                                            >
                                              <Download className="h-4 w-4 mr-2" />
                                              Download QR Code
                                            </Button>
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              className="w-full border-purple-400 text-purple-400"
                                            >
                                              <Download className="h-4 w-4 mr-2" />
                                              Download Overhead Slide
                                            </Button>
                                          </div>
                                        </div>
                                      </div>
                                      
                                      <div>
                                        <h3 className="font-semibold text-white mb-4">Event Activity</h3>
                                        <ResponsiveContainer width="100%" height={300}>
                                          <LineChart data={selectedEvent.activity}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                            <XAxis dataKey="time" stroke="#9CA3AF" />
                                            <YAxis stroke="#9CA3AF" />
                                            <Tooltip 
                                              contentStyle={{ 
                                                backgroundColor: '#1F2937', 
                                                border: '1px solid #7C3AED',
                                                borderRadius: '8px',
                                                color: '#fff'
                                              }} 
                                            />
                                            <Line 
                                              type="monotone" 
                                              dataKey="checkins" 
                                              stroke="#8B5CF6" 
                                              strokeWidth={2}
                                              name="Check-ins"
                                            />
                                          </LineChart>
                                        </ResponsiveContainer>
                                      </div>
                                    </div>
                                  )}
                                </DialogContent>
                              </Dialog>
                              
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDownloadQR(event.id)}
                                className="border-green-400 text-green-400"
                              >
                                <Download className="h-4 w-4" />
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
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
