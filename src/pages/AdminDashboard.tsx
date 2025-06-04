
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import C7LinkLogo from '@/components/C7LinkLogo';
import OverviewTab from '@/components/admin/OverviewTab';
import AnalyticsTab from '@/components/admin/AnalyticsTab';
import RevenueTab from '@/components/admin/RevenueTab';
import UsersTab from '@/components/admin/UsersTab';
import EventsTab from '@/components/admin/EventsTab';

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

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState(mockUsers);
  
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

          <TabsContent value="overview">
            <OverviewTab data={mockOverallData} />
          </TabsContent>

          <TabsContent value="analytics">
            <AnalyticsTab usageData={mockUsageData} overallData={mockOverallData} />
          </TabsContent>

          <TabsContent value="revenue">
            <RevenueTab paidUsers={mockOverallData.paidUsers} totalUsers={mockOverallData.totalUsers} />
          </TabsContent>

          <TabsContent value="users">
            <UsersTab users={users} onUpdateUsers={setUsers} />
          </TabsContent>

          <TabsContent value="events">
            <EventsTab events={mockEvents} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
