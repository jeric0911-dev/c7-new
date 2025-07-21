
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Users, Calendar, Settings, LogOut } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AdminProtectedRoute from '@/components/auth/AdminProtectedRoute';

const EventAdminDashboard = () => {
  const { user, signOut, userRole } = useAdminAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('events');

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/auth');
  };

  const handleAccessAdminDashboard = () => {
    navigate('/admin/login');
  };

  return (
    <AdminProtectedRoute requiredRole="event_admin">
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-purple-400">Event Admin Dashboard</h1>
              <p className="text-gray-400 mt-2">Manage your events and participants</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline" className="text-purple-400 border-purple-400">
                  {userRole === 'master_admin' ? 'Master Admin' : 'Event Admin'}
                </Badge>
                <span className="text-sm text-gray-400">{user?.email}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleAccessAdminDashboard}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Settings className="h-4 w-4 mr-2" />
                Access Admin Dashboard
              </Button>
              <Button
                onClick={handleSignOut}
                variant="outline"
                className="border-purple-400 text-purple-400 hover:bg-purple-600"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-gray-800">
              <TabsTrigger value="events" className="text-white data-[state=active]:bg-purple-600">
                <Calendar className="h-4 w-4 mr-2" />
                Events
              </TabsTrigger>
              <TabsTrigger value="participants" className="text-white data-[state=active]:bg-purple-600">
                <Users className="h-4 w-4 mr-2" />
                Participants
              </TabsTrigger>
              <TabsTrigger value="settings" className="text-white data-[state=active]:bg-purple-600">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="events" className="space-y-4">
              <Card className="bg-gray-900/50 border-purple-400/30">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-purple-400">Your Events</CardTitle>
                    <Button
                      onClick={() => navigate('/event')}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Create Event
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-400">No events created yet</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Create your first event to start managing participants
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="participants" className="space-y-4">
              <Card className="bg-gray-900/50 border-purple-400/30">
                <CardHeader>
                  <CardTitle className="text-purple-400">Event Participants</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-400">No participants yet</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Participants will appear here once they join your events
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-4">
              <Card className="bg-gray-900/50 border-purple-400/30">
                <CardHeader>
                  <CardTitle className="text-purple-400">Account Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-300">Email</label>
                    <div className="mt-1 p-2 bg-gray-800 rounded border border-gray-600">
                      {user?.email}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-300">Role</label>
                    <div className="mt-1 p-2 bg-gray-800 rounded border border-gray-600">
                      {userRole === 'master_admin' ? 'Master Administrator' : 'Event Administrator'}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-300">Account Status</label>
                    <div className="mt-1 p-2 bg-gray-800 rounded border border-gray-600">
                      <Badge variant="outline" className="text-green-400 border-green-400">
                        Active
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AdminProtectedRoute>
  );
};

export default EventAdminDashboard;
