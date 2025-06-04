
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Users, Calendar, MessageSquare, Video, DollarSign, Activity, UserPlus, Search, Heart, FileText } from 'lucide-react';
import C7LinkLogo from '@/components/C7LinkLogo';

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

const mockAccountBalance = 489 * 7.99; // Paid users * subscription price

const AdminDashboard = () => {
  const navigate = useNavigate();
  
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
              <Button variant="outline" onClick={() => navigate('/admin/events')} className="border-purple-400 text-purple-400">
                Manage Events
              </Button>
              <Button variant="outline" onClick={() => navigate('/admin/users')} className="border-purple-400 text-purple-400">
                Manage Users
              </Button>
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
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
