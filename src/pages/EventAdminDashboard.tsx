
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Users, Calendar, Settings, LogOut, Eye, Edit, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useQuery } from '@tanstack/react-query';
import AdminProtectedRoute from '@/components/auth/AdminProtectedRoute';

const EventAdminDashboard = () => {
  const { user, signOut, userRole } = useAdminAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('events');

  // Fetch admin's events
  const { data: events = [], isLoading: eventsLoading } = useQuery({
    queryKey: ['admin-events', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('created_by', user?.id)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id
  });

  // Fetch participants from admin's events
  const { data: participants = [], isLoading: participantsLoading } = useQuery({
    queryKey: ['admin-participants', user?.id],
    queryFn: async () => {
      if (!events.length) return [];
      
      const eventIds = events.map(event => event.id);
      const { data, error } = await supabase
        .from('event_participants')
        .select(`
          *,
          events!inner(title, created_by)
        `)
        .in('event_id', eventIds)
        .order('joined_at', { ascending: false });
      
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id && events.length > 0
  });

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/auth');
  };

  const handleAccessMasterDashboard = () => {
    if (userRole === 'master_admin') {
      navigate('/admin/master-dashboard');
    } else {
      navigate('/admin/auth');
    }
  };

  const handleDeleteEvent = async (eventId: string) => {
    try {
      const { error } = await supabase
        .from('events')
        .update({ status: 'deleted' })
        .eq('id', eventId);
      
      if (error) throw error;
      
      toast({
        title: "Event Deleted",
        description: "Event has been successfully deleted"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete event",
        variant: "destructive"
      });
    }
  };

  const totalParticipants = participants.length;
  const activeEvents = events.filter(event => event.status === 'active').length;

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
                onClick={handleAccessMasterDashboard}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Settings className="h-4 w-4 mr-2" />
                {userRole === 'master_admin' ? 'Master Dashboard' : 'Access Admin Portal'}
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

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-gray-900/50 border-purple-400/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-purple-300">Total Events</p>
                    <p className="text-2xl font-bold text-white">{events.length}</p>
                  </div>
                  <Calendar className="h-8 w-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gray-900/50 border-purple-400/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-purple-300">Active Events</p>
                    <p className="text-2xl font-bold text-white">{activeEvents}</p>
                  </div>
                  <Calendar className="h-8 w-8 text-green-400" />
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gray-900/50 border-purple-400/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-purple-300">Total Participants</p>
                    <p className="text-2xl font-bold text-white">{totalParticipants}</p>
                  </div>
                  <Users className="h-8 w-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>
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
                  {eventsLoading ? (
                    <div className="text-center py-8">
                      <p className="text-gray-400">Loading events...</p>
                    </div>
                  ) : events.length > 0 ? (
                    <div className="space-y-4">
                      {events.map((event) => (
                        <div key={event.id} className="bg-gray-800 rounded-lg p-4">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-white">{event.title}</h3>
                              <p className="text-gray-400 mt-1">{event.description}</p>
                              <div className="flex items-center gap-4 mt-2 text-sm text-gray-300">
                                <span>📍 {event.location}</span>
                                <span>📅 {event.event_date ? new Date(event.event_date).toLocaleDateString() : 'No date set'}</span>
                                <Badge variant={event.status === 'active' ? 'default' : 'secondary'}>
                                  {event.status}
                                </Badge>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => navigate(`/event/${event.id}`)}
                                className="border-blue-400 text-blue-400"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => navigate(`/event/${event.id}/edit`)}
                                className="border-yellow-400 text-yellow-400"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDeleteEvent(event.id)}
                                className="border-red-400 text-red-400"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-400">No events created yet</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Create your first event to start managing participants
                      </p>
                      <Button
                        onClick={() => navigate('/event')}
                        className="bg-purple-600 hover:bg-purple-700 mt-4"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Create Your First Event
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="participants" className="space-y-4">
              <Card className="bg-gray-900/50 border-purple-400/30">
                <CardHeader>
                  <CardTitle className="text-purple-400">Event Participants</CardTitle>
                </CardHeader>
                <CardContent>
                  {participantsLoading ? (
                    <div className="text-center py-8">
                      <p className="text-gray-400">Loading participants...</p>
                    </div>
                  ) : participants.length > 0 ? (
                    <div className="space-y-4">
                      {participants.map((participant) => (
                        <div key={participant.id} className="bg-gray-800 rounded-lg p-4">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-white font-medium">User ID: {participant.user_id}</p>
                              <p className="text-gray-400 text-sm">Event: {participant.events?.title}</p>
                              <p className="text-gray-400 text-sm">
                                Joined: {new Date(participant.joined_at).toLocaleDateString()}
                              </p>
                            </div>
                            <Badge variant={participant.status === 'active' ? 'default' : 'secondary'}>
                              {participant.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-400">No participants yet</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Participants will appear here once they join your events
                      </p>
                    </div>
                  )}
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
