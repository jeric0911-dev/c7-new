import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import {
  MessageCircle,
  User,
  Calendar,
  Clock,
  Eye,
  Reply,
  Trash2,
  Upload,
  Settings,
  Plus,
  BarChart3,
  Presentation,
  Users,
  MapPin,
  QrCode,
  Ban,
  UserX,
  Pause,
  Play,
  Download
} from 'lucide-react';

import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import PostCreator from '@/components/live-news/PostCreator';
import PostCard from '@/components/live-news/PostCard';
import SurveyManagement from '@/components/admin/SurveyManagement';

interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  event_date: string;
  banner_url: string;
  qr_code_url: string;
  map_url: string;
  status: 'active' | 'paused' | 'deleted';
  created_at: string;
}

interface EventParticipant {
  id: string;
  user_id: string;
  status: 'active' | 'blocked' | 'removed';
  joined_at: string;
  // User profile data
  name?: string;
  email?: string;
  profession?: string;
  photo?: string;
}

interface AdminMessage {
  id: string;
  sender_id: string;
  sender_name: string;
  sender_email: string;
  content: string;
  event_id?: string;
  created_at: string;
  status: 'unread' | 'read' | 'replied';
}

const EventAdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, signOut, isEventAdmin } = useAdminAuth();
  
  const [myEvents, setMyEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [eventParticipants, setEventParticipants] = useState<EventParticipant[]>([]);
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<AdminMessage | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  
  // Event creation/editing state
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    location: '',
    event_date: '',
  });
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  useEffect(() => {
    if (!user || !isEventAdmin) {
      navigate('/admin/auth');
      return;
    }
    loadMyEvents();
    loadMessages();
  }, [user, isEventAdmin, navigate]);

  const loadMyEvents = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .eq('created_by', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Type assertion for status field
      const typedEvents = (data || []).map(event => ({
        ...event,
        status: event.status as 'active' | 'paused' | 'deleted'
      }));
      
      setMyEvents(typedEvents);
      
      // Select first event by default
      if (typedEvents.length > 0 && !selectedEvent) {
        setSelectedEvent(typedEvents[0]);
      }
    } catch (error) {
      console.error('Error loading events:', error);
      toast({
        title: "Error",
        description: "Failed to load your events",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const loadMessages = async () => {
    if (!user) return;

    try {
      // Get messages sent to this admin for their events
      const { data, error } = await supabase
        .from('direct_messages')
        .select(`
          *,
          events!inner(created_by)
        `)
        .eq('events.created_by', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      const adminMessages: AdminMessage[] = (data || []).map(msg => ({
        id: msg.id,
        sender_id: msg.sender_id,
        sender_name: msg.sender_name,
        sender_email: '',
        content: msg.content,
        event_id: msg.event_id,
        created_at: msg.created_at,
        status: 'unread'
      }));

      setMessages(adminMessages);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const loadEventParticipants = async (eventId: string) => {
    try {
      // First get participants
      const { data: participantsData, error: participantsError } = await supabase
        .from('event_participants')
        .select('*')
        .eq('event_id', eventId);

      if (participantsError) throw participantsError;

      // Then get profiles for each participant
      const participants: EventParticipant[] = [];
      
      for (const participant of participantsData || []) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('name, email, profession, photo')
          .eq('id', participant.user_id)
          .single();

        participants.push({
          id: participant.id,
          user_id: participant.user_id,
          status: participant.status as 'active' | 'blocked' | 'removed',
          joined_at: participant.joined_at,
          name: profile?.name || 'Unknown',
          email: profile?.email || '',
          profession: profile?.profession || '',
          photo: profile?.photo || '/placeholder.svg'
        });
      }

      setEventParticipants(participants);
    } catch (error) {
      console.error('Error loading participants:', error);
    }
  };

  const createEvent = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('events')
        .insert({
          ...eventForm,
          created_by: user.id,
          event_date: eventForm.event_date ? new Date(eventForm.event_date).toISOString() : null
        })
        .select()
        .single();

      if (error) throw error;

      // Type assertion for the returned event
      const typedEvent = {
        ...data,
        status: data.status as 'active' | 'paused' | 'deleted'
      };

      toast({
        title: "Event Created",
        description: "Your event has been created successfully"
      });

      setMyEvents(prev => [typedEvent, ...prev]);
      setShowEventForm(false);
      setEventForm({ title: '', description: '', location: '', event_date: '' });
    } catch (error) {
      console.error('Error creating event:', error);
      toast({
        title: "Error",
        description: "Failed to create event",
        variant: "destructive"
      });
    }
  };

  const toggleEventStatus = async (event: Event) => {
    const newStatus = event.status === 'active' ? 'paused' : 'active';
    
    try {
      const { error } = await supabase
        .from('events')
        .update({ status: newStatus })
        .eq('id', event.id);

      if (error) throw error;

      setMyEvents(prev => prev.map(e => 
        e.id === event.id ? { ...e, status: newStatus } : e
      ));

      toast({
        title: newStatus === 'active' ? "Event Activated" : "Event Paused",
        description: `Event "${event.title}" has been ${newStatus}`
      });
    } catch (error) {
      console.error('Error updating event status:', error);
      toast({
        title: "Error",
        description: "Failed to update event status",
        variant: "destructive"
      });
    }
  };

  const blockUser = async (participantId: string, userId: string) => {
    try {
      const { error } = await supabase
        .from('event_participants')
        .update({ status: 'blocked' })
        .eq('id', participantId);

      if (error) throw error;

      setEventParticipants(prev => prev.map(p => 
        p.id === participantId ? { ...p, status: 'blocked' } : p
      ));

      toast({
        title: "User Blocked",
        description: "User has been blocked from this event"
      });
    } catch (error) {
      console.error('Error blocking user:', error);
      toast({
        title: "Error",
        description: "Failed to block user",
        variant: "destructive"
      });
    }
  };

  const removeUser = async (participantId: string) => {
    try {
      const { error } = await supabase
        .from('event_participants')
        .delete()
        .eq('id', participantId);

      if (error) throw error;

      setEventParticipants(prev => prev.filter(p => p.id !== participantId));

      toast({
        title: "User Removed",
        description: "User has been removed from this event"
      });
    } catch (error) {
      console.error('Error removing user:', error);
      toast({
        title: "Error",
        description: "Failed to remove user",
        variant: "destructive"
      });
    }
  };

  const handleReply = async () => {
    if (!selectedMessage || !replyContent.trim()) return;

    try {
      const { error } = await supabase
        .from('notifications')
        .insert({
          user_id: selectedMessage.sender_id,
          type: 'admin_reply',
          title: 'Event Admin Response',
          message: replyContent,
          data: {
            admin_reply: true,
            original_message_id: selectedMessage.id,
            event_id: selectedMessage.event_id
          }
        });

      if (error) throw error;

      toast({
        title: "Reply Sent",
        description: "Your reply has been sent to the user"
      });

      setSelectedMessage(null);
      setReplyContent('');
    } catch (error) {
      console.error('Error sending reply:', error);
      toast({
        title: "Error",
        description: "Failed to send reply",
        variant: "destructive"
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white flex items-center justify-center">
        <div className="text-purple-400">Loading Event Admin Dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-indigo-950 to-slate-950 text-white">
      {/* Header */}
      <div className="border-b border-purple-400/30 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-xl font-bold text-purple-400">Event Admin Dashboard</h1>
              <p className="text-sm text-gray-400">Manage your events and participants</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowEventForm(true)}
                className="border-purple-400 text-purple-400"
              >
                <Plus size={16} className="mr-2" />
                Create Event
              </Button>
              <Button 
                variant="destructive" 
                size="sm"
                onClick={signOut}
              >
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {myEvents.length === 0 ? (
          <Card className="border-purple-400/30 bg-gray-900/50">
            <CardContent className="p-12 text-center">
              <Calendar className="h-16 w-16 mx-auto mb-4 text-gray-600" />
              <h3 className="text-xl font-semibold text-white mb-2">No Events Yet</h3>
              <p className="text-gray-400 mb-6">Create your first event to start managing participants and content.</p>
              <Button
                onClick={() => setShowEventForm(true)}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Plus size={16} className="mr-2" />
                Create Your First Event
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Tabs defaultValue="events" className="w-full">
            <TabsList className="grid w-full grid-cols-5 bg-gray-900/50 border border-purple-400/30">
              <TabsTrigger value="events" className="text-white data-[state=active]:bg-purple-600">
                <Calendar size={14} className="mr-2" />
                My Events
              </TabsTrigger>
              <TabsTrigger value="participants" className="text-white data-[state=active]:bg-purple-600">
                <Users size={14} className="mr-2" />
                Participants
              </TabsTrigger>
              <TabsTrigger value="messages" className="text-white data-[state=active]:bg-purple-600">
                <MessageCircle size={14} className="mr-2" />
                Messages
              </TabsTrigger>
              <TabsTrigger value="content" className="text-white data-[state=active]:bg-purple-600">
                <Plus size={14} className="mr-2" />
                Content
              </TabsTrigger>
              <TabsTrigger value="surveys" className="text-white data-[state=active]:bg-purple-600">
                <BarChart3 size={14} className="mr-2" />
                Surveys
              </TabsTrigger>
            </TabsList>

            <TabsContent value="events" className="mt-6">
              <div className="grid gap-6">
                {myEvents.map((event) => (
                  <Card key={event.id} className="border-purple-400/30 bg-gray-900/50">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-white">{event.title}</CardTitle>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
                            <span className="flex items-center gap-1">
                              <MapPin size={12} />
                              {event.location || 'No location set'}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock size={12} />
                              {event.event_date ? new Date(event.event_date).toLocaleDateString() : 'No date set'}
                            </span>
                            <Badge 
                              variant={event.status === 'active' ? 'default' : 'secondary'}
                              className={event.status === 'active' ? 'bg-green-600' : 'bg-gray-600'}
                            >
                              {event.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleEventStatus(event)}
                            className="text-blue-400 hover:text-blue-300"
                          >
                            {event.status === 'active' ? <Pause size={16} /> : <Play size={16} />}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-purple-400 hover:text-purple-300"
                          >
                            <QrCode size={16} />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-300 mb-4">{event.description}</p>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSelectedEvent(event);
                          loadEventParticipants(event.id);
                        }}
                        className="border-purple-400 text-purple-400"
                      >
                        Manage Event
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="participants" className="mt-6">
              {selectedEvent ? (
                <Card className="border-purple-400/30 bg-gray-900/50">
                  <CardHeader>
                    <CardTitle className="text-purple-400">
                      Participants for "{selectedEvent.title}"
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {eventParticipants.map((participant) => (
                        <div
                          key={participant.id}
                          className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={participant.photo} />
                              <AvatarFallback className="bg-purple-600">
                                {participant.name?.charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-semibold text-white">{participant.name}</h3>
                              <p className="text-sm text-gray-400">{participant.profession}</p>
                              <Badge
                                variant={
                                  participant.status === 'active' ? 'default' :
                                  participant.status === 'blocked' ? 'destructive' : 'secondary'
                                }
                                className="mt-1"
                              >
                                {participant.status}
                              </Badge>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {participant.status !== 'blocked' && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => blockUser(participant.id, participant.user_id)}
                                className="text-yellow-400 hover:text-yellow-300"
                              >
                                <Ban size={16} />
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeUser(participant.id)}
                              className="text-red-400 hover:text-red-300"
                            >
                              <UserX size={16} />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-purple-400/30 bg-gray-900/50">
                  <CardContent className="p-8 text-center">
                    <Users className="h-12 w-12 mx-auto mb-4 text-gray-600" />
                    <p className="text-gray-400">Select an event to view its participants</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="messages" className="mt-6">
              <Card className="border-purple-400/30 bg-gray-900/50">
                <CardHeader>
                  <CardTitle className="text-purple-400">Messages to Admin</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {messages.length === 0 ? (
                      <div className="text-center py-8 text-gray-400">
                        <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-600" />
                        <p>No messages yet</p>
                      </div>
                    ) : (
                      messages.map((message) => (
                        <div
                          key={message.id}
                          className="p-4 bg-gray-800/30 rounded-lg"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-semibold text-white">{message.sender_name}</h3>
                              <p className="text-gray-300 mt-2">{message.content}</p>
                              <p className="text-xs text-gray-500 mt-2">
                                {new Date(message.created_at).toLocaleString()}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedMessage(message)}
                              className="text-purple-400 hover:text-purple-300"
                            >
                              <Reply size={16} />
                            </Button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="content" className="mt-6">
              <Card className="border-purple-400/30 bg-gray-900/50">
                <CardHeader>
                  <CardTitle className="text-purple-400">Create Content</CardTitle>
                </CardHeader>
                <CardContent>
                  <PostCreator onCreatePost={() => {}} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="surveys" className="mt-6">
              <Card className="border-purple-400/30 bg-gray-900/50">
                <CardHeader>
                  <CardTitle className="text-purple-400">Survey Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <SurveyManagement />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </div>

      {/* Reply Dialog */}
      <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
        <DialogContent className="bg-gray-900 border-purple-400/30">
          <DialogHeader>
            <DialogTitle className="text-white">Reply to Message</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-gray-800/50 rounded-lg">
              <p className="text-gray-300">{selectedMessage?.content}</p>
              <p className="text-xs text-gray-500 mt-2">
                From: {selectedMessage?.sender_name}
              </p>
            </div>
            <Textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Type your reply..."
              className="bg-gray-800 border-purple-400/30 text-white"
            />
            <div className="flex gap-2">
              <Button onClick={handleReply} className="bg-purple-600 hover:bg-purple-700">
                Send Reply
              </Button>
              <Button variant="outline" onClick={() => setSelectedMessage(null)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Event Creation Dialog */}
      <Dialog open={showEventForm} onOpenChange={setShowEventForm}>
        <DialogContent className="bg-gray-900 border-purple-400/30">
          <DialogHeader>
            <DialogTitle className="text-white">Create New Event</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Event Title"
              value={eventForm.title}
              onChange={(e) => setEventForm(prev => ({ ...prev, title: e.target.value }))}
              className="bg-gray-800 border-purple-400/30 text-white"
            />
            <Textarea
              placeholder="Event Description"
              value={eventForm.description}
              onChange={(e) => setEventForm(prev => ({ ...prev, description: e.target.value }))}
              className="bg-gray-800 border-purple-400/30 text-white"
            />
            <Input
              placeholder="Location"
              value={eventForm.location}
              onChange={(e) => setEventForm(prev => ({ ...prev, location: e.target.value }))}
              className="bg-gray-800 border-purple-400/30 text-white"
            />
            <Input
              type="datetime-local"
              value={eventForm.event_date}
              onChange={(e) => setEventForm(prev => ({ ...prev, event_date: e.target.value }))}
              className="bg-gray-800 border-purple-400/30 text-white"
            />
            <div className="flex gap-2">
              <Button onClick={createEvent} className="bg-purple-600 hover:bg-purple-700">
                Create Event
              </Button>
              <Button variant="outline" onClick={() => setShowEventForm(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EventAdminDashboard;